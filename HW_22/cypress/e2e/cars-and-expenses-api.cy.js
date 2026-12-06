import GaragePage from "../pages/GaragePage";
import ExpensesPage from "../pages/ExpensesPage";

describe("Cars & Expenses: Intercept, API and UI validation", () => {
  const brand = "Audi";
  const model = "TT";
  const mileage = 15000;

  let createdCarId;

  
  const today = new Date().toISOString().split("T")[0]; 
  const expensePayload = {
    mileage: 15500,
    liters: 40,
    totalCost: 2200,
    reportedAt: today,
  };

  beforeEach(() => {
    cy.visit("/");
    cy.contains("button", "Sign In").click();

    cy.env(["userEmail", "userPassword"]).then(({ userEmail, userPassword }) => {
      cy.get("#signinEmail").type(userEmail);
      cy.get("#signinPassword").type(userPassword);
    });

    cy.contains(".modal-footer button", "Login").click();
    cy.url().should("include", "/panel/garage");
  });

  it("should intercept car creation, validate via API, create expense via API and verify in UI", () => {
    
    cy.intercept("POST", "/api/cars").as("createCarRequest");

    
    GaragePage.addCar(brand, model, mileage);

    
    cy.wait("@createCarRequest").then((interception) => {
      expect(interception.response.statusCode).to.eq(201);
      createdCarId = interception.response.body.data.id;
      expect(createdCarId).to.be.a("number");
    });

   
    cy.then(() => {
      cy.request("GET", "/api/cars").then((response) => {
        expect(response.status).to.eq(200);

        const carsList = response.body.data;
        const foundCar = carsList.find((car) => car.id === createdCarId);

        expect(foundCar, "Created car should exist in GET /api/cars").to.exist;
        expect(foundCar.brand).to.eq(brand);
        expect(foundCar.model).to.eq(model);
        expect(foundCar.initialMileage).to.eq(mileage);
      });
    });

    
    cy.then(() => {
      const requestBody = {
        carId: createdCarId,
        reportedAt: expensePayload.reportedAt,
        mileage: expensePayload.mileage,
        liters: expensePayload.liters,
        totalCost: expensePayload.totalCost,
      };

      cy.createExpense(requestBody).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.status).to.eq("ok");

        const createdExpense = response.body.data;
        expect(createdExpense.carId).to.eq(createdCarId);
        expect(createdExpense.mileage).to.eq(expensePayload.mileage);
        expect(createdExpense.liters).to.eq(expensePayload.liters);
        expect(createdExpense.totalCost).to.eq(expensePayload.totalCost);
      });
    });

    
   GaragePage.goToExpenses();

    
cy.get("#carSelectDropdown").then(($btn) => {
  if (!$btn.text().includes(`${brand} ${model}`)) {
    cy.wrap($btn).click();
    cy.get("#carSelectDropdown ~ ul li.dropdown-item")
      .not(".disabled")
      .contains(`${brand} ${model}`)
      .first()
      .click();
  }
});

    
    cy.get("table.expenses_table tbody tr")
      .first()
      .within(() => {
        cy.contains(String(expensePayload.mileage)).should("be.visible");
        cy.contains(`${expensePayload.liters}L`).should("be.visible");
        cy.contains(`${expensePayload.totalCost}.00 USD`).should("be.visible");
      });
  });
});
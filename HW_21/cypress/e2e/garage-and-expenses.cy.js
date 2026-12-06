import garagePage from "../pages/GaragePage";
import expensesPage from "../pages/ExpensesPage";

describe("Garage and Fuel Expenses flow", () => {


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

  it("should add a car in Garage and add fuel expenses for it", () => {
    const brand = "Audi";
    const model = "TT";
    const initialMileage = 15000;

   
    garagePage
      .addCar(brand, model, initialMileage)
      .verifyCarAdded(brand, model)
      .goToExpenses();

   
    cy.url().should("include", "/panel/expenses");

    expensesPage
      .addFuelExpense({
        carLabel: `${brand} ${model}`,
        mileage: 15200,
        liters: 25,
        totalCost: 1200,
      })
      .verifyExpenseAdded(25, 1200);
  });
});
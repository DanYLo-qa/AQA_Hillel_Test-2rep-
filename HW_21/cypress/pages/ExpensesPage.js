class ExpensesPage {
  getAddExpenseButton() {
    return cy.contains("button", "Add an expense");
  }

  getCarSelect() {
    return cy.get("#addExpenseCar");
  }

  getLitersInput() {
    return cy.get("#addExpenseLiters");
  }

  getTotalCostInput() {
    return cy.get("#addExpenseTotalCost");
  }

  getMileageInput() {
    return cy.get("#addExpenseMileage");
  }

  getSubmitButton() {
    return cy.contains(".modal-footer button", "Add");
  }

  getExpensesTableRows() {
    return cy.get("table.expenses_table tbody tr");
  }

  addFuelExpense({ carLabel, mileage, liters, totalCost }) {
    this.getAddExpenseButton().click();

    if (carLabel) {
  this.getCarSelect()
    .contains("option", carLabel)
    .first()
    .then(($option) => {
      this.getCarSelect().select($option.val());
    });
}

    this.getMileageInput().clear().type(String(mileage));
    this.getLitersInput().clear().type(String(liters));
    this.getTotalCostInput().clear().type(String(totalCost));
    this.getSubmitButton().click();
    return this;
  }

  verifyExpenseAdded(liters, totalCost) {
    this.getExpensesTableRows()
      .first()
      .should("contain.text", String(liters))
      .and("contain.text", String(totalCost));
    return this;
  }
}

export default new ExpensesPage();
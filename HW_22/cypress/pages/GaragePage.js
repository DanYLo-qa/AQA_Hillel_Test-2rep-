class GaragePage {
  
  getAddCarButton() {
    return cy.contains("button", "Add car");
  }

  getBrandSelect() {
    return cy.get("#addCarBrand");
  }

  getModelSelect() {
    return cy.get("#addCarModel");
  }

  getMileageInput() {
    return cy.get("#addCarMileage");
  }

  getSubmitButton() {
    return cy.contains(".modal-footer button", "Add");
  }

  getCarCards() {
    return cy.get(".car-list .car-item");
  }

  
  addCar(brand, model, mileage) {
    this.getAddCarButton().click();
    this.getBrandSelect().select(brand);
    this.getModelSelect().select(model);
    this.getMileageInput().clear().type(String(mileage));
    this.getSubmitButton().click();
    return this;
  }

  verifyCarAdded(brand, model) {
    this.getCarCards()
      .should("contain.text", brand)
      .and("contain.text", model);
    return this;
  }

  goToExpenses() {
  cy.contains('.sidebar a, nav a', 'Fuel expenses').filter(':visible').first().click();
  }
}

export default new GaragePage();
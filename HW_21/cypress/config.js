const { defineConfig } = require("cypress");

module.exports = defineConfig({
  reporter: "mochawesome",
  reporterOptions: {
    reportDir: "cypress/reports/mochawesome",
    overwrite: false,
    html: true,
    json: true,
  },
  e2e: {
    baseUrl: "https://guest:welcome2qauto@qauto.forstudy.space",
    specPattern: "HW_21/cypress/e2e/**/*.cy.js",
    env: {
      userEmail: "adam1@example.com",
      userPassword: "Adam3111",
    },
    setupNodeEvents(on, config) {
      return config;
    },
  },
});
const { defineConfig } = require("cypress");
const baseConfig = require("./config");

module.exports = defineConfig({
  ...baseConfig,
  e2e: {
    ...baseConfig.e2e,
     baseUrl: "https://guest:welcome2qauto@qauto2.forstudy.space",
    specPattern: "HW_21/cypress/e2e/**/*.cy.js",
    env: {
      userEmail: "adam2@example.com",
      userPassword: "Adam3222",
    },
  },
});
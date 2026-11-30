import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: "https://qaautomationresume.com",
    specPattern: "cypress/e2e/**/*.cy.ts",
    supportFile: "cypress/support/e2e.ts",
    viewportWidth: 1366,
    viewportHeight: 900,
    defaultCommandTimeout: 8000,
    // Retries absorb rare network hiccups in CI only; locally we want to see flakiness.
    retries: { runMode: 1, openMode: 0 },
    video: false,
    screenshotOnRunFailure: true,
    // Cypress 16: non-secret values go in `expose` (sync read); secrets belong in `env` (read via cy.env).
    expose: {
      practicePath: "/automation-practice.html",
      apiBaseUrl: "https://jsonplaceholder.typicode.com",
    },
  },
});

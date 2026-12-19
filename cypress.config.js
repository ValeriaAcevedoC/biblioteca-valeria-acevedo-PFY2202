import { defineConfig } from 'cypress'

export default defineConfig({
  video: false,
  screenshotOnRunFailure: true,

  viewportWidth: 1440,
  viewportHeight: 900,

  defaultCommandTimeout: 10000,
  requestTimeout: 10000,
  responseTimeout: 15000,

  retries: {
    runMode: 1,
    openMode: 0,
  },

  e2e: {
    baseUrl: 'http://127.0.0.1:5173',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    testIsolation: true,
  },
})
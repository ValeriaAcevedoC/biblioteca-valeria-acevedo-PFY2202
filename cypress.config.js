import { defineConfig } from 'cypress'
import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import istanbulCoverage from 'istanbul-lib-coverage'

const { createCoverageMap } = istanbulCoverage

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

    setupNodeEvents(on, config) {
      let cobertura = createCoverageMap({})

      on('before:run', () => {
        cobertura = createCoverageMap({})

        rmSync('.nyc_output-e2e', {
          recursive: true,
          force: true,
        })
      })

      on('task', {
        guardarCobertura(registros) {
          registros.forEach((registro) => {
            cobertura.merge(registro)
          })

          mkdirSync('.nyc_output-e2e', {
            recursive: true,
          })

          writeFileSync(
            '.nyc_output-e2e/coverage.json',
            JSON.stringify(cobertura.toJSON()),
          )

          return null
        },
      })

      return config
    },
  },
})
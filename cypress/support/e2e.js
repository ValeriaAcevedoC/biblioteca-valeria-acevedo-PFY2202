import './commands'

let registros = []

function capturarCobertura(ventana) {
  if (ventana.__coverage__) {
    registros.push(
      JSON.parse(
        JSON.stringify(ventana.__coverage__),
      ),
    )
  }
}

beforeEach(() => {
  registros = []
})

Cypress.on('window:before:load', (ventana) => {
  ventana.addEventListener('beforeunload', () => {
    capturarCobertura(ventana)
  })
})

afterEach(() => {
  cy.window({ log: false }).then((ventana) => {
    capturarCobertura(ventana)

    if (registros.length > 0) {
      return cy.task(
        'guardarCobertura',
        registros,
        { log: false },
      )
    }
  })
})
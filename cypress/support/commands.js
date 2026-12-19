Cypress.Commands.add('visitarBiblioteca', (ruta = '/') => {
  cy.visit(`/#${ruta}`)
})
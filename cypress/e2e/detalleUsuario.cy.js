describe('Detalle de usuarios de la biblioteca', () => {
  beforeEach(() => {
    cy.visitarBiblioteca('/usuarios/1')
  })

  it('muestra el perfil del lector', () => {
    cy.contains('Perfil del lector')
      .should('be.visible')
  })

  it('muestra el nombre del usuario', () => {
    cy.contains('h1', 'Camila González')
      .should('be.visible')
  })

  it('muestra el correo electrónico del usuario', () => {
    cy.contains('camila@example.com')
      .should('be.visible')
  })

  it('muestra el resumen de préstamos', () => {
    cy.get('[aria-label="Resumen de préstamos"]')
      .should('be.visible')
  })

  it('muestra los tres préstamos totales', () => {
    cy.contains('article', 'Préstamos totales')
      .should('contain.text', '3')
  })

  it('muestra los dos préstamos activos', () => {
    cy.contains('article', 'Préstamos activos')
      .should('contain.text', '2')
  })

  it('muestra el préstamo devuelto', () => {
    cy.contains('article', 'Préstamos devueltos')
      .should('contain.text', '1')
  })

  it('muestra el historial de préstamos', () => {
    cy.contains('h2', 'Historial de préstamos')
      .should('be.visible')
  })

  it('muestra los libros asociados al usuario', () => {
    cy.contains('h3', 'El hobbit')
      .should('be.visible')

    cy.contains('h3', 'Orgullo y prejuicio')
      .should('be.visible')

    cy.contains('h3', 'El nombre del viento')
      .should('be.visible')
  })

  it('diferencia los préstamos activos y devueltos', () => {
    cy.contains('article', 'El hobbit')
      .should('contain.text', 'Activo')

    cy.contains('article', 'El nombre del viento')
      .should('contain.text', 'Devuelto')
  })

  it('muestra las fechas del préstamo', () => {
    cy.contains('article', 'El hobbit')
      .should('contain.text', '05-12-2026')
      .and('contain.text', '19-12-2026')
  })

  it('permite navegar al detalle del libro prestado', () => {
    cy.contains('article', 'El hobbit')
      .within(() => {
        cy.contains('a', 'Ver libro').click()
      })

    cy.location('hash')
      .should('eq', '#/libros/1')

    cy.contains('h1', 'El hobbit')
      .should('be.visible')
  })

  it('permite volver al listado de usuarios', () => {
    cy.contains('a', 'Volver a usuarios').click()

    cy.location('hash')
      .should('eq', '#/usuarios')

    cy.contains('h1', 'Usuarios de la biblioteca')
      .should('be.visible')
  })

  it('muestra un estado vacío para usuarios sin préstamos', () => {
    cy.visitarBiblioteca('/usuarios/8')

    cy.contains('h1', 'Vicente Muñoz')
      .should('be.visible')

    cy.contains('Sin préstamos registrados')
      .should('be.visible')

    cy.contains('Este usuario todavía no tiene préstamos asociados.')
      .should('be.visible')
  })

  it('muestra un error para un usuario inexistente', () => {
    cy.visitarBiblioteca('/usuarios/999')

    cy.get('[role="alert"]')
      .should('be.visible')
      .and('contain.text', 'Usuario no encontrado')

    cy.contains('button', 'Reintentar')
      .should('be.visible')
  })
})
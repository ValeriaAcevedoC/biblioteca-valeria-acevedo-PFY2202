describe('Detalle de libros de la biblioteca', () => {
  beforeEach(() => {
    cy.visitarBiblioteca('/libros/1')
  })

  it('muestra el título del libro', () => {
    cy.contains('h1', 'El hobbit')
      .should('be.visible')
  })

  it('muestra el autor del libro', () => {
    cy.contains('J. R. R. Tolkien')
      .should('be.visible')
  })

  it('muestra el ISBN del libro', () => {
    cy.contains('9780547928227')
      .should('be.visible')
  })

  it('muestra el género literario', () => {
    cy.contains('Fantasía')
      .should('be.visible')
  })

  it('muestra la sección de disponibilidad', () => {
    cy.contains('Disponibilidad de ejemplares')
      .should('be.visible')
  })

  it('muestra el estado disponible del libro', () => {
    cy.contains(/^Disponible$/)
      .should('be.visible')
  })

  it('muestra las cinco copias totales', () => {
    cy.contains(/^Totales$/)
      .parent()
      .should('contain.text', '5')
  })

  it('muestra las dos copias prestadas', () => {
    cy.contains(/^Prestadas$/)
      .parent()
      .should('contain.text', '2')
  })

  it('muestra las tres copias disponibles', () => {
    cy.contains(/^Disponibles$/)
      .parent()
      .should('contain.text', '3')
  })

  it('muestra la sección de usuarios con préstamos activos', () => {
    cy.contains('Usuarios con préstamos activos')
      .should('be.visible')
  })

  it('muestra a los usuarios que tienen prestado el libro', () => {
    cy.contains('Camila González')
      .should('be.visible')

    cy.contains('Matías Rodríguez')
      .should('be.visible')
  })

  it('muestra los correos de los prestatarios', () => {
    cy.contains('camila@example.com')
      .should('be.visible')

    cy.contains('matias@example.com')
      .should('be.visible')
  })

  it('muestra las fechas de préstamo y devolución', () => {
    cy.contains('05-12-2026')
      .should('be.visible')

    cy.contains('19-12-2026')
      .should('be.visible')

    cy.contains('10-12-2026')
      .should('be.visible')

    cy.contains('24-12-2026')
      .should('be.visible')
  })

  it('permite regresar al catálogo de libros', () => {
    cy.contains('a', 'Volver al catálogo').click()

    cy.location('hash')
      .should('eq', '#/libros')

    cy.contains('h1', 'Catálogo de libros')
      .should('be.visible')
  })

  it('muestra un mensaje de error para un libro inexistente', () => {
    cy.visitarBiblioteca('/libros/999')

    cy.get('[role="alert"]')
      .should('be.visible')
      .and(
        'contain.text',
        'No se encontró la información solicitada.',
      )

    cy.contains('button', 'Reintentar')
      .should('be.visible')
  })
})
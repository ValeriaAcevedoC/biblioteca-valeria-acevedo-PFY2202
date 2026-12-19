describe('Catálogo de libros de la biblioteca', () => {
  beforeEach(() => {
    cy.visitarBiblioteca('/libros')
  })

  it('muestra el título del catálogo', () => {
    cy.contains('h1', 'Catálogo de libros')
      .should('be.visible')
  })

  it('muestra los 24 libros disponibles en el catálogo', () => {
    cy.contains('Mostrando 24 libros')
      .should('be.visible')
  })

  it('muestra los filtros por género literario', () => {
    cy.contains('button', 'Todos').should('be.visible')
    cy.contains('button', 'Fantasía').should('be.visible')
    cy.contains('button', 'Romance').should('be.visible')
    cy.contains('button', 'Misterio').should('be.visible')
    cy.contains('button', 'Ciencia ficción').should('be.visible')
  })

  it('permite filtrar los libros de fantasía', () => {
    cy.contains('button', 'Fantasía').click()

    cy.contains('Mostrando 6 libros')
      .should('be.visible')

    cy.contains('h2', 'El hobbit')
      .should('be.visible')

    cy.contains('h2', 'Orgullo y prejuicio')
      .should('not.exist')
  })

  it('permite filtrar los libros de romance', () => {
    cy.contains('button', 'Romance').click()

    cy.contains('Mostrando 6 libros')
      .should('be.visible')

    cy.contains('h2', 'Orgullo y prejuicio')
      .should('be.visible')

    cy.contains('h2', 'El hobbit')
      .should('not.exist')
  })

  it('permite filtrar los libros de misterio', () => {
    cy.contains('button', 'Misterio').click()

    cy.contains('Mostrando 6 libros')
      .should('be.visible')

    cy.contains('h2', 'El hobbit')
      .should('not.exist')
  })

  it('permite filtrar los libros de ciencia ficción', () => {
    cy.contains('button', 'Ciencia ficción').click()

    cy.contains('Mostrando 6 libros')
      .should('be.visible')

    cy.contains('h2', 'Orgullo y prejuicio')
      .should('not.exist')
  })

  it('permite restablecer el filtro Todos', () => {
    cy.contains('button', 'Fantasía').click()

    cy.contains('Mostrando 6 libros')
      .should('be.visible')

    cy.contains('button', 'Todos').click()

    cy.contains('Mostrando 24 libros')
      .should('be.visible')
  })

  it('muestra la información del libro El hobbit', () => {
    cy.contains('article', 'El hobbit')
      .should('contain.text', 'J. R. R. Tolkien')
      .and('contain.text', '9780547928227')
  })

  it('muestra la disponibilidad de ejemplares', () => {
    cy.contains('article', 'El hobbit')
      .should('contain.text', 'Disponible')
      .and('contain.text', 'Totales')
      .and('contain.text', 'Prestadas')
      .and('contain.text', 'Disponibles')
  })

  it('permite acceder al detalle de un libro', () => {
    cy.contains('article', 'El hobbit')
      .within(() => {
        cy.contains('a', 'Ver detalle').click()
      })

    cy.location('hash').should('eq', '#/libros/1')

    cy.contains('h1', 'El hobbit')
      .should('be.visible')
  })

  it('permite volver al catálogo desde el detalle', () => {
    cy.contains('article', 'El hobbit')
      .within(() => {
        cy.contains('a', 'Ver detalle').click()
      })

    cy.contains('a', 'Volver al catálogo').click()

    cy.location('hash').should('eq', '#/libros')

    cy.contains('h1', 'Catálogo de libros')
      .should('be.visible')
  })
})
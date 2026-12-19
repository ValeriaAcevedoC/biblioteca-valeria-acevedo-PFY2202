describe('Página de inicio de la biblioteca', () => {
  beforeEach(() => {
    cy.visitarBiblioteca('/')
  })

  it('muestra el nombre de la biblioteca', () => {
    cy.get('header')
      .should('contain.text', 'Lecturas para Todos')
  })

  it('muestra el título principal', () => {
    cy.get('h1')
      .should('contain.text', 'Un mundo de historias por descubrir')
  })

  it('muestra la descripción de la biblioteca', () => {
    cy.contains('Explora nuestra colección de libros')
      .should('be.visible')
  })

  it('muestra las estadísticas de la biblioteca', () => {
    cy.contains('Una comunidad que crece')
      .should('be.visible')
  })

  it('muestra los 24 libros del catálogo', () => {
    cy.contains('article', 'Libros en el catálogo')
      .should('contain.text', '24')
  })

  it('muestra los 8 usuarios registrados', () => {
    cy.contains('article', 'Usuarios registrados')
      .should('contain.text', '8')
  })

  it('muestra los 84 ejemplares disponibles', () => {
    cy.contains('article', 'Ejemplares disponibles')
      .should('contain.text', '84')
  })

  it('muestra los 10 préstamos activos', () => {
    cy.contains('article', 'Préstamos activos')
      .should('contain.text', '10')
  })

  it('permite navegar al catálogo desde el inicio', () => {
    cy.contains('a', 'Explorar catálogo').click()

    cy.location('hash').should('eq', '#/libros')

    cy.contains('h1', 'Catálogo de libros')
      .should('be.visible')
  })

  it('permite navegar a los usuarios desde el inicio', () => {
    cy.contains('a', 'Ver usuarios').click()

    cy.location('hash').should('eq', '#/usuarios')

    cy.contains('h1', 'Usuarios de la biblioteca')
      .should('be.visible')
  })

  it('muestra el pie de página', () => {
    cy.get('footer')
      .should('be.visible')
      .and('contain.text', 'Lecturas para Todos')
      .and('contain.text', 'Duoc UC')
  })
})
describe('Navegación y rutas de la biblioteca', () => {
  beforeEach(() => {
    cy.visitarBiblioteca('/')
  })

  it('muestra los enlaces principales del menú', () => {
    cy.get('nav').within(() => {
      cy.contains('a', 'Inicio').should('be.visible')
      cy.contains('a', 'Libros').should('be.visible')
      cy.contains('a', 'Usuarios').should('be.visible')
    })
  })

  it('identifica la página de inicio como activa', () => {
    cy.get('nav')
      .contains('a', /^Inicio$/)
      .should('have.attr', 'aria-current', 'page')
  })

  it('permite navegar al catálogo desde el menú', () => {
    cy.get('nav')
      .contains('a', /^Libros$/)
      .click()

    cy.location('hash')
      .should('eq', '#/libros')

    cy.contains('h1', 'Catálogo de libros')
      .should('be.visible')
  })

  it('identifica el catálogo como sección activa', () => {
    cy.get('nav')
      .contains('a', /^Libros$/)
      .click()

    cy.get('nav')
      .contains('a', /^Libros$/)
      .should('have.attr', 'aria-current', 'page')
  })

  it('permite navegar a los usuarios desde el menú', () => {
    cy.get('nav')
      .contains('a', /^Usuarios$/)
      .click()

    cy.location('hash')
      .should('eq', '#/usuarios')

    cy.contains('h1', 'Usuarios de la biblioteca')
      .should('be.visible')
  })

  it('identifica usuarios como sección activa', () => {
    cy.get('nav')
      .contains('a', /^Usuarios$/)
      .click()

    cy.get('nav')
      .contains('a', /^Usuarios$/)
      .should('have.attr', 'aria-current', 'page')
  })

  it('permite regresar al inicio desde el menú', () => {
    cy.get('nav')
      .contains('a', /^Libros$/)
      .click()

    cy.get('nav')
      .contains('a', /^Inicio$/)
      .click()

    cy.contains('h1', 'Un mundo de historias por descubrir')
      .should('be.visible')
  })

  it('permite regresar al inicio mediante el logo', () => {
    cy.get('nav')
      .contains('a', /^Usuarios$/)
      .click()

    cy.get('nav')
      .contains('a', 'Lecturas para Todos')
      .click()

    cy.contains('h1', 'Un mundo de historias por descubrir')
      .should('be.visible')
  })

  it('permite retroceder mediante el navegador', () => {
    cy.get('nav')
      .contains('a', /^Libros$/)
      .click()

    cy.get('nav')
      .contains('a', /^Usuarios$/)
      .click()

    cy.location('hash')
      .should('eq', '#/usuarios')

    cy.go('back')

    cy.location('hash')
      .should('eq', '#/libros')

    cy.contains('h1', 'Catálogo de libros')
      .should('be.visible')
  })

  it('permite avanzar mediante el navegador', () => {
    cy.get('nav')
      .contains('a', /^Libros$/)
      .click()

    cy.get('nav')
      .contains('a', /^Usuarios$/)
      .click()

    cy.location('hash')
      .should('eq', '#/usuarios')

    cy.go('back')

    cy.location('hash')
      .should('eq', '#/libros')

    cy.go('forward')

    cy.location('hash')
      .should('eq', '#/usuarios')

    cy.contains('h1', 'Usuarios de la biblioteca')
      .should('be.visible')
  })

  it('permite acceder directamente al detalle de un libro', () => {
    cy.visitarBiblioteca('/libros/1')

    cy.contains('h1', 'El hobbit')
      .should('be.visible')
  })

  it('permite acceder directamente al detalle de un usuario', () => {
    cy.visitarBiblioteca('/usuarios/1')

    cy.contains('h1', 'Camila González')
      .should('be.visible')
  })

  it('muestra el código 404 para rutas inexistentes', () => {
    cy.visitarBiblioteca('/ruta-inexistente')

    cy.contains('h1', '404')
      .should('be.visible')

    cy.contains('h2', 'Página no encontrada')
      .should('be.visible')
  })

  it('muestra un mensaje explicativo en la página 404', () => {
    cy.visitarBiblioteca('/ruta-inexistente')

    cy.contains(
      'La página que estás buscando no existe o no está disponible.',
    ).should('be.visible')
  })

  it('mantiene el menú y el pie de página en la ruta 404', () => {
    cy.visitarBiblioteca('/ruta-inexistente')

    cy.get('nav').should('be.visible')

    cy.get('footer').should('be.visible')
  })

  it('permite regresar al inicio desde la página 404', () => {
    cy.visitarBiblioteca('/ruta-inexistente')

    cy.contains('a', 'Volver al inicio')
      .click()

    cy.contains('h1', 'Un mundo de historias por descubrir')
      .should('be.visible')
  })
})
function verificarSinDesbordamiento() {
  cy.document().should((documento) => {
    expect(
      documento.documentElement.scrollWidth,
    ).to.be.at.most(
      documento.documentElement.clientWidth + 1,
    )
  })
}

describe('Diseño responsive de la biblioteca', () => {
  describe('Dispositivos móviles', () => {
    beforeEach(() => {
      cy.viewport(390, 844)
    })

    it('muestra correctamente la página de inicio', () => {
      cy.visitarBiblioteca('/')

      cy.contains('h1', 'Un mundo de historias por descubrir')
        .should('be.visible')

      cy.contains('a', 'Explorar catálogo')
        .should('be.visible')

      verificarSinDesbordamiento()
    })

    it('mantiene visible el menú de navegación', () => {
      cy.visitarBiblioteca('/')

      cy.get('nav').within(() => {
        cy.contains('a', /^Inicio$/).should('be.visible')
        cy.contains('a', /^Libros$/).should('be.visible')
        cy.contains('a', /^Usuarios$/).should('be.visible')
      })
    })

    it('muestra correctamente el catálogo de libros', () => {
      cy.visitarBiblioteca('/libros')

      cy.contains('Mostrando 24 libros')
        .should('be.visible')

      cy.get('main article')
        .should('have.length', 24)

      verificarSinDesbordamiento()
    })

    it('permite utilizar los filtros de género', () => {
      cy.visitarBiblioteca('/libros')

      cy.contains('button', /^Fantasía$/)
        .click()

      cy.contains('h2', 'El hobbit')
        .should('be.visible')

      cy.get('main article')
        .should('have.length', 6)

      verificarSinDesbordamiento()
    })

    it('muestra correctamente el detalle de un libro', () => {
      cy.visitarBiblioteca('/libros/1')

      cy.contains('h1', 'El hobbit')
        .should('be.visible')

      cy.contains('Disponibilidad de ejemplares')
        .should('be.visible')

      verificarSinDesbordamiento()
    })

    it('muestra correctamente el listado de usuarios', () => {
      cy.visitarBiblioteca('/usuarios')

      cy.contains('Mostrando 8 usuarios')
        .should('be.visible')

      cy.get('main article')
        .should('have.length', 8)

      verificarSinDesbordamiento()
    })

    it('muestra correctamente el historial de préstamos', () => {
      cy.visitarBiblioteca('/usuarios/1')

      cy.contains('h1', 'Camila González')
        .should('be.visible')

      cy.contains('Historial de préstamos')
        .should('be.visible')

      verificarSinDesbordamiento()
    })

    it('permite navegar entre páginas desde el móvil', () => {
      cy.visitarBiblioteca('/')

      cy.get('nav')
        .contains('a', /^Libros$/)
        .click()

      cy.contains('h1', 'Catálogo de libros')
        .should('be.visible')

      cy.get('nav')
        .contains('a', /^Usuarios$/)
        .click()

      cy.contains('h1', 'Usuarios de la biblioteca')
        .should('be.visible')

      verificarSinDesbordamiento()
    })

    it('muestra correctamente la página 404', () => {
      cy.visitarBiblioteca('/ruta-inexistente')

      cy.contains('h1', '404')
        .should('be.visible')

      cy.contains('a', 'Volver al inicio')
        .should('be.visible')

      verificarSinDesbordamiento()
    })
  })

  describe('Dispositivos tablet', () => {
    beforeEach(() => {
      cy.viewport(768, 1024)
    })

    it('muestra correctamente la página de inicio', () => {
      cy.visitarBiblioteca('/')

      cy.contains('h1', 'Un mundo de historias por descubrir')
        .should('be.visible')

      cy.contains('Libros en el catálogo')
        .should('be.visible')

      verificarSinDesbordamiento()
    })

    it('muestra correctamente el catálogo', () => {
      cy.visitarBiblioteca('/libros')

      cy.contains('Mostrando 24 libros')
        .should('be.visible')

      verificarSinDesbordamiento()
    })

    it('muestra correctamente los usuarios', () => {
      cy.visitarBiblioteca('/usuarios')

      cy.contains('Mostrando 8 usuarios')
        .should('be.visible')

      verificarSinDesbordamiento()
    })
  })

  describe('Computadores de escritorio', () => {
    beforeEach(() => {
      cy.viewport(1440, 900)
    })

    it('muestra correctamente la página de inicio', () => {
      cy.visitarBiblioteca('/')

      cy.contains('h1', 'Un mundo de historias por descubrir')
        .should('be.visible')

      verificarSinDesbordamiento()
    })

    it('muestra correctamente el catálogo completo', () => {
      cy.visitarBiblioteca('/libros')

      cy.get('main article')
        .should('have.length', 24)

      verificarSinDesbordamiento()
    })

    it('muestra correctamente todos los usuarios', () => {
      cy.visitarBiblioteca('/usuarios')

      cy.get('main article')
        .should('have.length', 8)

      verificarSinDesbordamiento()
    })
  })
})
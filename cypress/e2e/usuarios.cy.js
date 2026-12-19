describe('Listado de usuarios de la biblioteca', () => {
  beforeEach(() => {
    cy.visitarBiblioteca('/usuarios')
  })

  it('muestra el título de la página de usuarios', () => {
    cy.contains('h1', 'Usuarios de la biblioteca')
      .should('be.visible')
  })

  it('muestra la descripción de la comunidad lectora', () => {
    cy.contains('Conoce a nuestra comunidad lectora')
      .should('be.visible')
  })

  it('muestra los ocho usuarios registrados', () => {
    cy.contains('Mostrando 8 usuarios')
      .should('be.visible')

    cy.get('main article')
      .should('have.length', 8)
  })

  it('muestra los nombres de todos los usuarios', () => {
    const nombres = [
      'Camila González',
      'Matías Rodríguez',
      'Sofía Martínez',
      'Diego Fernández',
      'Isidora Morales',
      'Benjamín Silva',
      'Antonia Rojas',
      'Vicente Muñoz',
    ]

    nombres.forEach((nombre) => {
      cy.contains('h2', nombre)
        .should('be.visible')
    })
  })

  it('muestra el correo electrónico del usuario', () => {
    cy.contains('article', 'Camila González')
      .should('contain.text', 'camila@example.com')
  })

  it('muestra los préstamos activos de Camila', () => {
    cy.contains('article', 'Camila González')
      .within(() => {
        cy.contains(/^Préstamos activos$/)
          .parent()
          .should('contain.text', '2')
      })
  })

  it('muestra los préstamos devueltos de Camila', () => {
    cy.contains('article', 'Camila González')
      .within(() => {
        cy.contains(/^Devueltos$/)
          .parent()
          .should('contain.text', '1')
      })
  })

  it('muestra correctamente los usuarios sin préstamos', () => {
    cy.contains('article', 'Vicente Muñoz')
      .within(() => {
        cy.contains(/^Préstamos activos$/)
          .parent()
          .should('contain.text', '0')

        cy.contains(/^Devueltos$/)
          .parent()
          .should('contain.text', '0')
      })
  })

  it('muestra un enlace de préstamos para cada usuario', () => {
    cy.get('main article')
      .find('a')
      .should('have.length', 8)
      .each((enlace) => {
        cy.wrap(enlace)
          .should('contain.text', 'Ver préstamos')
      })
  })

  it('permite acceder al detalle de Camila González', () => {
    cy.contains('article', 'Camila González')
      .within(() => {
        cy.contains('a', 'Ver préstamos').click()
      })

    cy.location('hash')
      .should('eq', '#/usuarios/1')

    cy.contains('h1', 'Camila González')
      .should('be.visible')
  })

  it('permite acceder al detalle de otro usuario', () => {
    cy.contains('article', 'Matías Rodríguez')
      .within(() => {
        cy.contains('a', 'Ver préstamos').click()
      })

    cy.location('hash')
      .should('eq', '#/usuarios/2')

    cy.contains('h1', 'Matías Rodríguez')
      .should('be.visible')
  })

  it('permite regresar al listado de usuarios', () => {
    cy.contains('article', 'Camila González')
      .within(() => {
        cy.contains('a', 'Ver préstamos').click()
      })

    cy.contains('a', 'Volver a usuarios').click()

    cy.location('hash')
      .should('eq', '#/usuarios')

    cy.contains('Mostrando 8 usuarios')
      .should('be.visible')
  })
})
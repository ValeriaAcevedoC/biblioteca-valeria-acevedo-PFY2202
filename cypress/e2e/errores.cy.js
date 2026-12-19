function visitarConError(ruta, clave, tipo) {
  cy.visit(`/#${ruta}`, {
    onBeforeLoad(ventana) {
      ventana.sessionStorage.setItem(
        `error:${clave}`,
        tipo,
      )
    },
  })
}

describe('Manejo de errores y reintentos', () => {
  it('muestra un error de conexión en el catálogo', () => {
    visitarConError('/libros', 'libros', 'red')

    cy.get('[role="alert"]')
      .should('be.visible')
      .and('contain.text', 'No fue posible conectar con el servidor.')
  })

  it('permite recuperar el catálogo después de un error de red', () => {
    visitarConError('/libros', 'libros', 'red')

    cy.get('[role="alert"]').should('be.visible')

    cy.get('[role="alert"]')
      .contains('button', 'Reintentar')
      .click()

    cy.contains('Mostrando 24 libros')
      .should('be.visible')

    cy.get('[role="alert"]').should('not.exist')
  })

  it('muestra un error 500 en el catálogo', () => {
    visitarConError('/libros', 'libros', 'servidor')

    cy.get('[role="alert"]')
      .should('be.visible')
      .and(
        'contain.text',
        'El servidor presenta problemas. Intenta nuevamente.',
      )
  })

  it('recupera el catálogo después de un error del servidor', () => {
    visitarConError('/libros', 'libros', 'servidor')

    cy.get('[role="alert"]')
      .contains('button', 'Reintentar')
      .click()

    cy.contains('Mostrando 24 libros')
      .should('be.visible')

    cy.get('[role="alert"]').should('not.exist')
  })

  it('muestra un error al consultar los géneros', () => {
    visitarConError('/libros', 'generos', 'servidor')

    cy.get('[role="alert"]')
      .should('be.visible')
      .and('contain.text', 'El servidor presenta problemas.')
  })

  it('recupera los géneros mediante un reintento', () => {
    visitarConError('/libros', 'generos', 'servidor')

    cy.get('[role="alert"]')
      .contains('button', 'Reintentar')
      .click()

    cy.contains('button', /^Fantasía$/)
      .should('be.visible')

    cy.get('[role="alert"]').should('not.exist')
  })

  it('muestra un error en el detalle de un libro', () => {
    visitarConError('/libros/1', 'detalleLibro', 'red')

    cy.get('[role="alert"]')
      .should('be.visible')
      .and('contain.text', 'No fue posible conectar con el servidor.')
  })

  it('recupera el detalle del libro mediante un reintento', () => {
    visitarConError('/libros/1', 'detalleLibro', 'servidor')

    cy.get('[role="alert"]')
      .contains('button', 'Reintentar')
      .click()

    cy.contains('h1', 'El hobbit')
      .should('be.visible')

    cy.get('[role="alert"]').should('not.exist')
  })

  it('muestra un error de GraphQL en el listado de usuarios', () => {
    visitarConError('/usuarios', 'usuarios', 'graphql')

    cy.get('[role="alert"]')
      .should('be.visible')
      .and('contain.text', 'Error temporal de GraphQL')
  })

  it('recupera el listado de usuarios después de un error GraphQL', () => {
    visitarConError('/usuarios', 'usuarios', 'graphql')

    cy.get('[role="alert"]')
      .contains('button', 'Reintentar')
      .click()

    cy.contains('Mostrando 8 usuarios')
      .should('be.visible')

    cy.get('[role="alert"]').should('not.exist')
  })

  it('muestra un error GraphQL en el detalle del usuario', () => {
    visitarConError(
      '/usuarios/1',
      'detalleUsuario',
      'graphql',
    )

    cy.get('[role="alert"]')
      .should('be.visible')
      .and('contain.text', 'Error temporal de GraphQL')
  })

  it('recupera el detalle del usuario mediante un reintento', () => {
    visitarConError(
      '/usuarios/1',
      'detalleUsuario',
      'graphql',
    )

    cy.get('[role="alert"]')
      .contains('button', 'Reintentar')
      .click()

    cy.contains('h1', 'Camila González')
      .should('be.visible')

    cy.contains('Historial de préstamos')
      .should('be.visible')

    cy.get('[role="alert"]').should('not.exist')
  })

  it('muestra un error al cargar las estadísticas del inicio', () => {
    visitarConError('/', 'libros', 'servidor')

    cy.get('[role="alert"]')
      .should('be.visible')
      .and('contain.text', 'El servidor presenta problemas.')
  })

  it('recupera las estadísticas del inicio mediante un reintento', () => {
    visitarConError('/', 'libros', 'servidor')

    cy.get('[role="alert"]')
      .contains('button', 'Reintentar')
      .click()

    cy.contains('article', 'Libros en el catálogo')
      .should('contain.text', '24')

    cy.contains('article', 'Usuarios registrados')
      .should('contain.text', '8')

    cy.get('[role="alert"]').should('not.exist')
  })

  it('muestra el indicador de carga mientras recupera los datos', () => {
    visitarConError('/libros/1', 'detalleLibro', 'red')

    cy.get('[role="alert"]')
      .contains('button', 'Reintentar')
      .click()

    cy.get('[role="status"]')
      .should('be.visible')

    cy.contains('h1', 'El hobbit')
      .should('be.visible')

    cy.get('[role="status"]').should('not.exist')
  })
})
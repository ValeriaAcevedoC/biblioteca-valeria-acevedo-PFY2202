import { describe, test, expect } from '@jest/globals'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'

import '../mocks/setupIntegracion'
import { server } from '../../mocks/server'
import { renderizarConProviders } from '../helpers/renderizarConProviders'

import EstadisticasBiblioteca from '../../components/inicio/EstadisticasBiblioteca'

function renderizarEstadisticas() {
  return renderizarConProviders(
    <EstadisticasBiblioteca />,
  )
}

async function comprobarEstadistica(titulo, cantidad) {
  const encabezado = await screen.findByRole('heading', {
    name: titulo,
  })

  const tarjeta = encabezado.closest('article')

  expect(
    within(tarjeta).getByText(String(cantidad), {
      exact: true,
    }),
  ).toBeInTheDocument()
}

describe('Integración de estadísticas de la biblioteca', () => {
  test('muestra el encabezado de estadísticas', () => {
    renderizarEstadisticas()

    expect(
      screen.getByRole('heading', {
        name: 'Una comunidad que crece',
      }),
    ).toBeInTheDocument()
  })

  test('muestra el estado de carga inicial', async () => {
    renderizarEstadisticas()

    expect(
      screen.getByText('Cargando estadísticas...'),
    ).toBeInTheDocument()

    await screen.findByRole('heading', {
      name: 'Libros en el catálogo',
    })

    expect(
      screen.queryByText('Cargando estadísticas...'),
    ).not.toBeInTheDocument()
  })

  test('obtiene el total de libros mediante REST', async () => {
    renderizarEstadisticas()

    await comprobarEstadistica(
      'Libros en el catálogo',
      24,
    )
  })

  test('obtiene el total de usuarios mediante GraphQL', async () => {
    renderizarEstadisticas()

    await comprobarEstadistica(
      'Usuarios registrados',
      8,
    )
  })

  test('calcula los ejemplares disponibles', async () => {
    renderizarEstadisticas()

    await comprobarEstadistica(
      'Ejemplares disponibles',
      84,
    )
  })

  test('calcula los préstamos activos', async () => {
    renderizarEstadisticas()

    await comprobarEstadistica(
      'Préstamos activos',
      10,
    )
  })

  test('integra simultáneamente REST y GraphQL', async () => {
    renderizarEstadisticas()

    await comprobarEstadistica('Libros en el catálogo', 24)
    await comprobarEstadistica('Usuarios registrados', 8)
    await comprobarEstadistica('Ejemplares disponibles', 84)
    await comprobarEstadistica('Préstamos activos', 10)

    expect(
      screen.getAllByRole('article'),
    ).toHaveLength(4)
  })

  test('muestra estadísticas en cero cuando no existen datos', async () => {
    server.use(
      http.get('*/api/libros', () => {
        return HttpResponse.json([])
      }),

      http.post('*/api/graphql', () => {
        return HttpResponse.json({
          data: {
            usuarios: [],
          },
        })
      }),
    )

    renderizarEstadisticas()

    await comprobarEstadistica('Libros en el catálogo', 0)
    await comprobarEstadistica('Usuarios registrados', 0)
    await comprobarEstadistica('Ejemplares disponibles', 0)
    await comprobarEstadistica('Préstamos activos', 0)
  })

  test('maneja errores del servicio REST', async () => {
    server.use(
      http.get('*/api/libros', () => {
        return new HttpResponse(null, {
          status: 500,
        })
      }),
    )

    renderizarEstadisticas()

    const alerta = await screen.findByRole('alert')

    expect(
      within(alerta).getByText(
        'El servidor presenta problemas. Intenta nuevamente.',
      ),
    ).toBeInTheDocument()
  })

  test('maneja errores del servicio GraphQL', async () => {
    server.use(
      http.post('*/api/graphql', () => {
        return HttpResponse.json({
          errors: [
            {
              message: 'Error al consultar usuarios.',
              extensions: {
                code: 'GRAPHQL_ERROR',
              },
            },
          ],
        })
      }),
    )

    renderizarEstadisticas()

    const alerta = await screen.findByRole('alert')

    expect(
      within(alerta).getByText(
        'Error al consultar usuarios.',
      ),
    ).toBeInTheDocument()
  })

  test('recupera las estadísticas después de un error REST', async () => {
    const usuario = userEvent.setup()

    server.use(
      http.get(
        '*/api/libros',
        () => {
          return new HttpResponse(null, {
            status: 500,
          })
        },
        { once: true },
      ),
    )

    renderizarEstadisticas()

    const alerta = await screen.findByRole('alert')

    await usuario.click(
      within(alerta).getByRole('button', {
        name: 'Reintentar',
      }),
    )

    await comprobarEstadistica('Libros en el catálogo', 24)
    await comprobarEstadistica('Usuarios registrados', 8)

    expect(
      screen.queryByRole('alert'),
    ).not.toBeInTheDocument()
  })

  test('recupera las estadísticas después de un error GraphQL', async () => {
    const usuario = userEvent.setup()

    server.use(
      http.post(
        '*/api/graphql',
        () => {
          return new HttpResponse(null, {
            status: 500,
          })
        },
        { once: true },
      ),
    )

    renderizarEstadisticas()

    const alerta = await screen.findByRole('alert')

    await usuario.click(
      within(alerta).getByRole('button', {
        name: 'Reintentar',
      }),
    )

    await comprobarEstadistica('Usuarios registrados', 8)
    await comprobarEstadistica('Préstamos activos', 10)

    expect(
      screen.queryByRole('alert'),
    ).not.toBeInTheDocument()
  })
})
import { describe, test, expect } from '@jest/globals'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { graphql, HttpResponse } from 'msw'

import '../mocks/setupIntegracion'
import { server } from '../../mocks/server'
import { renderizarConProviders } from '../helpers/renderizarConProviders'
import Usuarios from '../../pages/Usuarios'

const apiGraphql = graphql.link('*/api/graphql')

describe('Integración de usuarios con GraphQL', () => {
  test('muestra el título de la página', async () => {
    renderizarConProviders(<Usuarios />)

    expect(
      screen.getByRole('heading', {
        name: 'Usuarios de la biblioteca',
      }),
    ).toBeInTheDocument()

    await screen.findByText('Mostrando 8 usuarios')
  })

  test('muestra el estado de carga inicial', async () => {
    renderizarConProviders(<Usuarios />)

    expect(
      screen.getByRole('status'),
    ).toBeInTheDocument()

    await screen.findByText('Mostrando 8 usuarios')
  })

  test('carga los ocho usuarios mediante GraphQL', async () => {
    renderizarConProviders(<Usuarios />)

    expect(
      await screen.findByText('Mostrando 8 usuarios'),
    ).toBeInTheDocument()

    expect(
      screen.getAllByRole('article'),
    ).toHaveLength(8)
  })

  test('muestra los datos personales del usuario', async () => {
    renderizarConProviders(<Usuarios />)

    expect(
      await screen.findByRole('heading', {
        name: 'Camila González',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByText('camila@example.com'),
    ).toBeInTheDocument()
  })

  test('muestra los préstamos activos y devueltos', async () => {
    renderizarConProviders(<Usuarios />)

    const nombre = await screen.findByRole('heading', {
      name: 'Camila González',
    })

    const tarjeta = nombre.closest('article')

    expect(
      within(tarjeta).getByText('Préstamos activos'),
    ).toBeInTheDocument()

    expect(
      within(tarjeta).getByText('Devueltos'),
    ).toBeInTheDocument()

    expect(
      within(tarjeta).getByText('2'),
    ).toBeInTheDocument()

    expect(
      within(tarjeta).getByText('1'),
    ).toBeInTheDocument()
  })

  test('muestra el enlace al historial de préstamos', async () => {
    renderizarConProviders(<Usuarios />)

    const enlace = await screen.findByRole('link', {
      name: 'Ver préstamos de Camila González',
    })

    expect(enlace).toHaveAttribute(
      'href',
      expect.stringMatching(/^\/usuarios\/.+/),
    )
  })

  test('muestra un estado vacío cuando no hay usuarios', async () => {
    server.use(
      apiGraphql.query('ObtenerUsuarios', () => {
        return HttpResponse.json({
          data: {
            usuarios: [],
          },
        })
      }),
    )

    renderizarConProviders(<Usuarios />)

    expect(
      await screen.findByRole('heading', {
        name: 'No hay usuarios',
      }),
    ).toBeInTheDocument()
  })

  test('maneja los errores de GraphQL', async () => {
    server.use(
      apiGraphql.query('ObtenerUsuarios', () => {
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

    renderizarConProviders(<Usuarios />)

    const alerta = await screen.findByRole('alert')

    expect(
      within(alerta).getByText(
        'Error al consultar usuarios.',
      ),
    ).toBeInTheDocument()
  })

  test('maneja los errores HTTP del servidor GraphQL', async () => {
    server.use(
      apiGraphql.query('ObtenerUsuarios', () => {
        return new HttpResponse(null, {
          status: 500,
        })
      }),
    )

    renderizarConProviders(<Usuarios />)

    const alerta = await screen.findByRole('alert')

    expect(
      within(alerta).getByText(
        'El servidor presenta problemas. Intenta nuevamente.',
      ),
    ).toBeInTheDocument()
  })

  test('permite recuperar los usuarios después de un error', async () => {
    const usuario = userEvent.setup()

    server.use(
      apiGraphql.query(
        'ObtenerUsuarios',
        () => {
          return HttpResponse.json({
            errors: [
              {
                message: 'Error temporal de GraphQL.',
              },
            ],
          })
        },
        { once: true },
      ),
    )

    renderizarConProviders(<Usuarios />)

    const alerta = await screen.findByRole('alert')

    await usuario.click(
      within(alerta).getByRole('button', {
        name: 'Reintentar',
      }),
    )

    expect(
      await screen.findByText('Mostrando 8 usuarios'),
    ).toBeInTheDocument()

    expect(
      screen.queryByRole('alert'),
    ).not.toBeInTheDocument()
  })
})
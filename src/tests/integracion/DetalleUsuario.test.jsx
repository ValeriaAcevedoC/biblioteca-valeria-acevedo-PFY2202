import { describe, test, expect } from '@jest/globals'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Routes, Route } from 'react-router'
import { http, HttpResponse } from 'msw'

import '../mocks/setupIntegracion'
import { server } from '../../mocks/server'
import { renderizarConProviders } from '../helpers/renderizarConProviders'

import Usuarios from '../../pages/Usuarios'
import DetalleUsuario from '../../pages/DetalleUsuario'
import DetalleLibro from '../../pages/DetalleLibro'

function renderizarRutas(ruta = '/usuarios/1') {
  return renderizarConProviders(
    <Routes>
      <Route
        path="/usuarios"
        element={<Usuarios />}
      />

      <Route
        path="/usuarios/:id"
        element={<DetalleUsuario />}
      />

      <Route
        path="/libros/:id"
        element={<DetalleLibro />}
      />
    </Routes>,
    { ruta },
  )
}

async function esperarDetalle() {
  return screen.findByRole('heading', {
    name: 'Camila González',
    level: 1,
  })
}

describe('Integración del detalle de usuarios', () => {
  test('permite navegar desde usuarios al detalle', async () => {
    const usuario = userEvent.setup()

    renderizarRutas('/usuarios')

    await usuario.click(
      await screen.findByRole('link', {
        name: 'Ver préstamos de Camila González',
      }),
    )

    expect(
      await esperarDetalle(),
    ).toBeInTheDocument()
  })

  test('muestra el estado de carga inicial', async () => {
    renderizarRutas()

    expect(
      screen.getByText(
        'Cargando información del usuario...',
      ),
    ).toBeInTheDocument()

    await esperarDetalle()
  })

  test('muestra el nombre y correo del usuario', async () => {
    renderizarRutas()

    expect(
      await esperarDetalle(),
    ).toBeInTheDocument()

    expect(
      screen.getByText('camila@example.com'),
    ).toBeInTheDocument()

    expect(
      screen.getByText('Perfil del lector'),
    ).toBeInTheDocument()
  })

  test('muestra el resumen de préstamos totales', async () => {
    renderizarRutas()

    await esperarDetalle()

    const resumen = screen.getByRole('region', {
      name: 'Resumen de préstamos',
    })

    const tarjeta = within(resumen)
      .getByText('Préstamos totales')
      .closest('article')

    expect(
      within(tarjeta).getByText('3'),
    ).toBeInTheDocument()
  })

  test('muestra correctamente los préstamos activos', async () => {
    renderizarRutas()

    await esperarDetalle()

    const resumen = screen.getByRole('region', {
      name: 'Resumen de préstamos',
    })

    const tarjeta = within(resumen)
      .getByText('Préstamos activos')
      .closest('article')

    expect(
      within(tarjeta).getByText('2'),
    ).toBeInTheDocument()

    expect(
      screen.getAllByText('Activo', {
        exact: true,
      }),
    ).toHaveLength(2)
  })

  test('muestra correctamente los préstamos devueltos', async () => {
    renderizarRutas()

    await esperarDetalle()

    const resumen = screen.getByRole('region', {
      name: 'Resumen de préstamos',
    })

    const tarjeta = within(resumen)
      .getByText('Préstamos devueltos')
      .closest('article')

    expect(
      within(tarjeta).getByText('1'),
    ).toBeInTheDocument()

    expect(
      screen.getByText('Devuelto', {
        exact: true,
      }),
    ).toBeInTheDocument()
  })

  test('muestra el historial completo de préstamos', async () => {
    renderizarRutas()

    await esperarDetalle()

    expect(
      screen.getByRole('heading', {
        name: 'Historial de préstamos',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getAllByRole('link', {
        name: /^Ver libro /,
      }),
    ).toHaveLength(3)

    expect(
      screen.getByRole('heading', {
        name: 'El hobbit',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        name: 'El nombre del viento',
      }),
    ).toBeInTheDocument()
  })

  test('muestra las fechas de préstamo y devolución', async () => {
    renderizarRutas()

    await esperarDetalle()

    const tarjeta = screen
      .getByRole('heading', {
        name: 'El hobbit',
      })
      .closest('article')

    expect(
      within(tarjeta).getByText(
        'Préstamo: 05-12-2026',
      ),
    ).toBeInTheDocument()

    expect(
      within(tarjeta).getByText(
        'Devolución: 19-12-2026',
      ),
    ).toBeInTheDocument()
  })

  test('muestra un estado vacío cuando no hay préstamos', async () => {
    renderizarRutas('/usuarios/8')

    expect(
      await screen.findByRole('heading', {
        name: 'Vicente Muñoz',
        level: 1,
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        name: 'Sin préstamos registrados',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByText(
        'Este usuario todavía no tiene préstamos asociados.',
      ),
    ).toBeInTheDocument()

    expect(
      screen.queryByRole('link', {
        name: /^Ver libro /,
      }),
    ).not.toBeInTheDocument()
  })

  test('permite navegar desde un préstamo al detalle del libro', async () => {
    const usuario = userEvent.setup()

    renderizarRutas()

    await esperarDetalle()

    await usuario.click(
      screen.getByRole('link', {
        name: 'Ver libro El hobbit',
      }),
    )

    expect(
      await screen.findByRole('heading', {
        name: 'El hobbit',
        level: 1,
      }),
    ).toBeInTheDocument()
  })

  test('permite regresar al listado de usuarios', async () => {
    const usuario = userEvent.setup()

    renderizarRutas()

    await esperarDetalle()

    await usuario.click(
      screen.getByRole('link', {
        name: 'Volver a usuarios',
      }),
    )

    expect(
      await screen.findByRole('heading', {
        name: 'Usuarios de la biblioteca',
      }),
    ).toBeInTheDocument()

    expect(
      await screen.findByText('Mostrando 8 usuarios'),
    ).toBeInTheDocument()
  })

  test('maneja errores de GraphQL', async () => {
    server.use(
      http.post('*/api/graphql', () => {
        return HttpResponse.json({
          errors: [
            {
              message: 'Usuario no encontrado.',
              extensions: {
                code: 'NOT_FOUND',
              },
            },
          ],
        })
      }),
    )

    renderizarRutas('/usuarios/999')

    const alerta = await screen.findByRole('alert')

    expect(
      within(alerta).getByText(
        'Usuario no encontrado.',
      ),
    ).toBeInTheDocument()
  })

  test('maneja errores internos del servidor', async () => {
    server.use(
      http.post('*/api/graphql', () => {
        return new HttpResponse(null, {
          status: 500,
        })
      }),
    )

    renderizarRutas()

    const alerta = await screen.findByRole('alert')

    expect(
      within(alerta).getByText(
        'El servidor presenta problemas. Intenta nuevamente.',
      ),
    ).toBeInTheDocument()
  })

  test('permite recuperar el detalle después de un error', async () => {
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

    renderizarRutas()

    const alerta = await screen.findByRole('alert')

    await usuario.click(
      within(alerta).getByRole('button', {
        name: 'Reintentar',
      }),
    )

    expect(
      await esperarDetalle(),
    ).toBeInTheDocument()

    expect(
      screen.queryByRole('alert'),
    ).not.toBeInTheDocument()
  })
})
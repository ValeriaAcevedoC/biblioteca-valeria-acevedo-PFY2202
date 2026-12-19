import { describe, test, expect } from '@jest/globals'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Routes, Route } from 'react-router'
import { http, HttpResponse } from 'msw'

import '../mocks/setupIntegracion'
import { server } from '../../mocks/server'
import { renderizarConProviders } from '../helpers/renderizarConProviders'
import Libros from '../../pages/Libros'
import DetalleLibro from '../../pages/DetalleLibro'

function renderizarRutas(ruta = '/libros') {
  return renderizarConProviders(
    <Routes>
      <Route path="/libros" element={<Libros />} />

      <Route
        path="/libros/:id"
        element={<DetalleLibro />}
      />
    </Routes>,
    { ruta },
  )
}

async function abrirLibro(titulo = 'El hobbit') {
  const usuario = userEvent.setup()

  renderizarRutas()

  const encabezado = await screen.findByRole('heading', {
    name: titulo,
    exact: true,
  })

  const tarjeta = encabezado.closest('article')

  await usuario.click(
    within(tarjeta).getByRole('link'),
  )

  return usuario
}

describe('Integración del detalle de libros', () => {
  test('permite navegar desde el catálogo al detalle', async () => {
    await abrirLibro()

    expect(
      await screen.findByRole('heading', {
        name: 'El hobbit',
        level: 1,
      }),
    ).toBeInTheDocument()
  })

  test('muestra el estado de carga del detalle', async () => {
    await abrirLibro()

    expect(
      screen.getByText('Cargando detalle del libro...'),
    ).toBeInTheDocument()

    await screen.findByRole('heading', {
      name: 'El hobbit',
      level: 1,
    })
  })

  test('muestra el autor y el ISBN del libro', async () => {
    await abrirLibro()

    await screen.findByRole('heading', {
      name: 'El hobbit',
      level: 1,
    })

    expect(
      screen.getAllByText('J. R. R. Tolkien').length,
    ).toBeGreaterThan(0)

    expect(
      screen.getByText('ISBN: 9780547928227'),
    ).toBeInTheDocument()
  })

  test('muestra la disponibilidad de ejemplares', async () => {
    await abrirLibro()

    expect(
      await screen.findByRole('heading', {
        name: 'Disponibilidad de ejemplares',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByText('Disponible', { exact: true }),
    ).toBeInTheDocument()

    expect(screen.getByText('5')).toBeInTheDocument()
    expect(screen.getByText('2')).toBeInTheDocument()
    expect(screen.getByText('3')).toBeInTheDocument()
  })

  test('muestra los usuarios con préstamos activos', async () => {
    await abrirLibro()

    expect(
      await screen.findByRole('heading', {
        name: 'Usuarios con préstamos activos',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByText('Camila González'),
    ).toBeInTheDocument()

    expect(
      screen.getByText('Matías Rodríguez'),
    ).toBeInTheDocument()
  })

  test('muestra los correos de los prestatarios', async () => {
    await abrirLibro()

    expect(
      await screen.findByText('camila@example.com'),
    ).toBeInTheDocument()

    expect(
      screen.getByText('matias@example.com'),
    ).toBeInTheDocument()
  })

  test('muestra un estado vacío cuando no hay préstamos', async () => {
    await abrirLibro('El nombre del viento')

    expect(
      await screen.findByRole('heading', {
        name: 'Sin préstamos activos',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByText(
        'Actualmente ningún usuario tiene prestado este libro.',
      ),
    ).toBeInTheDocument()
  })

  test('permite regresar al catálogo de libros', async () => {
    const usuario = await abrirLibro()

    await screen.findByRole('heading', {
      name: 'El hobbit',
      level: 1,
    })

    await usuario.click(
      screen.getByRole('link', {
        name: 'Volver al catálogo',
      }),
    )

    expect(
      await screen.findByRole('heading', {
        name: 'Catálogo de libros',
      }),
    ).toBeInTheDocument()

    expect(
      await screen.findByText('Mostrando 24 libros'),
    ).toBeInTheDocument()
  })

  test('maneja el error 404 de un libro inexistente', async () => {
    server.use(
      http.get('*/api/libros/:id', () => {
        return new HttpResponse(null, {
          status: 404,
        })
      }),
    )

    renderizarRutas('/libros/inexistente')

    const alerta = await screen.findByRole('alert')

    expect(
      within(alerta).getByText(
        'No se encontró la información solicitada.',
      ),
    ).toBeInTheDocument()
  })

  test('maneja los errores internos del servidor', async () => {
    server.use(
      http.get('*/api/libros/:id', () => {
        return new HttpResponse(null, {
          status: 500,
        })
      }),
    )

    await abrirLibro()

    const alerta = await screen.findByRole('alert')

    expect(
      within(alerta).getByText(
        'El servidor presenta problemas. Intenta nuevamente.',
      ),
    ).toBeInTheDocument()
  })

  test('permite recuperar el detalle después de un error', async () => {
    server.use(
      http.get(
        '*/api/libros/:id',
        () => {
          return new HttpResponse(null, {
            status: 500,
          })
        },
        { once: true },
      ),
    )

    const usuario = await abrirLibro()

    const alerta = await screen.findByRole('alert')

    await usuario.click(
      within(alerta).getByRole('button', {
        name: 'Reintentar',
      }),
    )

    expect(
      await screen.findByRole('heading', {
        name: 'El hobbit',
        level: 1,
      }),
    ).toBeInTheDocument()

    expect(
      screen.queryByRole('alert'),
    ).not.toBeInTheDocument()
  })
})
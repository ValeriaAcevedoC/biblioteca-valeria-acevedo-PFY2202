import { describe, test, expect } from '@jest/globals'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'

import '../mocks/setupIntegracion'
import { server } from '../../mocks/server'
import { renderizarConProviders } from '../helpers/renderizarConProviders'
import Libros from '../../pages/Libros'

describe('Integración del catálogo de libros', () => {
  test('muestra el título del catálogo', () => {
    renderizarConProviders(<Libros />)

    expect(
      screen.getByRole('heading', {
        name: 'Catálogo de libros',
      }),
    ).toBeInTheDocument()
  })

  test('muestra el estado de carga inicial', async () => {
    renderizarConProviders(<Libros />)

    expect(
      screen.getByText('Cargando catálogo de libros...'),
    ).toBeInTheDocument()

    await screen.findByText('Mostrando 24 libros')
  })

  test('carga los 24 libros desde la API REST', async () => {
    renderizarConProviders(<Libros />)

    expect(
      await screen.findByText('Mostrando 24 libros'),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        name: 'El hobbit',
      }),
    ).toBeInTheDocument()
  })

  test('carga los géneros literarios', async () => {
    renderizarConProviders(<Libros />)

    for (const genero of [
      'Todos',
      'Fantasía',
      'Romance',
      'Misterio',
      'Ciencia ficción',
    ]) {
      expect(
        await screen.findByRole('button', {
          name: genero,
          exact: true,
        }),
      ).toBeInTheDocument()
    }

    await screen.findByText('Mostrando 24 libros')
  })

  test('filtra los libros por género literario', async () => {
    const usuario = userEvent.setup()

    renderizarConProviders(<Libros />)

    await screen.findByText('Mostrando 24 libros')

    await usuario.click(
      screen.getByRole('button', {
        name: 'Fantasía',
      }),
    )

    expect(
      await screen.findByText('Mostrando 6 libros'),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        name: 'El hobbit',
      }),
    ).toBeInTheDocument()

    expect(
      screen.queryByRole('heading', {
        name: 'Orgullo y prejuicio',
      }),
    ).not.toBeInTheDocument()
  })

  test('restablece el catálogo al seleccionar Todos', async () => {
    const usuario = userEvent.setup()

    renderizarConProviders(<Libros />)

    await screen.findByText('Mostrando 24 libros')

    await usuario.click(
      screen.getByRole('button', {
        name: 'Fantasía',
      }),
    )

    await screen.findByText('Mostrando 6 libros')

    await usuario.click(
      screen.getByRole('button', {
        name: 'Todos',
        exact: true,
      }),
    )

    expect(
      await screen.findByText('Mostrando 24 libros'),
    ).toBeInTheDocument()
  })

  test('muestra un mensaje cuando no existen libros', async () => {
    server.use(
      http.get('*/api/libros', () => {
        return HttpResponse.json([])
      }),
    )

    renderizarConProviders(<Libros />)

    expect(
      await screen.findByRole('heading', {
        name: /no hay|no encontramos|sin resultados/i,
      }),
    ).toBeInTheDocument()
  })

  test('muestra un mensaje cuando falla el servidor', async () => {
    server.use(
      http.get('*/api/libros', () => {
        return new HttpResponse(null, {
          status: 500,
        })
      }),
    )

    renderizarConProviders(<Libros />)

    const alerta = await screen.findByRole('alert')

    expect(
      within(alerta).getByText(
        'El servidor presenta problemas. Intenta nuevamente.',
      ),
    ).toBeInTheDocument()
  })

  test('permite reintentar después de un error', async () => {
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

    renderizarConProviders(<Libros />)

    const alerta = await screen.findByRole('alert')

    await usuario.click(
      within(alerta).getByRole('button', {
        name: 'Reintentar',
      }),
    )

    expect(
      await screen.findByText('Mostrando 24 libros'),
    ).toBeInTheDocument()
  })
})
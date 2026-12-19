import { describe, test, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import TarjetaPrestamo from '../../../../components/usuarios/TarjetaPrestamo'

describe('Componente TarjetaPrestamo', () => {
  const prestamo = {
    id: 1,
    estado: 'activo',
    fechaPrestamo: '2026-12-05',
    fechaDevolucion: '2026-12-19',
    libro: {
      id: 1,
      titulo: 'El hobbit',
      autor: 'J. R. R. Tolkien',
      isbn: '9780547928227',
      generoId: 'fantasia',
    },
  }

  function renderTarjeta(datos = prestamo) {
    return render(
      <MemoryRouter>
        <TarjetaPrestamo prestamo={datos} />
      </MemoryRouter>,
    )
  }

  test('renderiza una estructura semántica de artículo', () => {
    renderTarjeta()

    expect(
      screen.getByRole('article'),
    ).toBeInTheDocument()
  })

  test('muestra el estado activo del préstamo', () => {
    renderTarjeta()

    expect(
      screen.getByText('Activo'),
    ).toBeInTheDocument()
  })

  test('muestra el estado devuelto del préstamo', () => {
    renderTarjeta({
      ...prestamo,
      estado: 'devuelto',
    })

    expect(
      screen.getByText('Devuelto'),
    ).toBeInTheDocument()

    expect(
      screen.queryByText('Activo'),
    ).not.toBeInTheDocument()
  })

  test('aplica el estilo correspondiente al préstamo activo', () => {
    renderTarjeta()

    expect(
      screen.getByText('Activo'),
    ).toHaveClass('bg-amber-100', 'text-amber-800')
  })

  test('aplica el estilo correspondiente al préstamo devuelto', () => {
    renderTarjeta({
      ...prestamo,
      estado: 'devuelto',
    })

    expect(
      screen.getByText('Devuelto'),
    ).toHaveClass('bg-green-100', 'text-green-800')
  })

  test('muestra el título del libro', () => {
    renderTarjeta()

    expect(
      screen.getByRole('heading', {
        name: 'El hobbit',
        level: 3,
      }),
    ).toBeInTheDocument()
  })

  test('muestra el autor del libro', () => {
    renderTarjeta()

    expect(
      screen.getByText('J. R. R. Tolkien'),
    ).toBeInTheDocument()
  })

  test('muestra el ISBN del libro', () => {
    renderTarjeta()

    expect(
      screen.getByText('ISBN: 9780547928227'),
    ).toBeInTheDocument()
  })

  test('muestra la fecha de préstamo formateada', () => {
    renderTarjeta()

    expect(
      screen.getByText('Préstamo: 05-12-2026'),
    ).toBeInTheDocument()
  })

  test('muestra la fecha de devolución formateada', () => {
    renderTarjeta()

    expect(
      screen.getByText('Devolución: 19-12-2026'),
    ).toBeInTheDocument()
  })

  test('maneja una fecha de devolución ausente', () => {
    renderTarjeta({
      ...prestamo,
      fechaDevolucion: null,
    })

    expect(
      screen.getByText('Devolución: Sin fecha'),
    ).toBeInTheDocument()
  })

  test('maneja una fecha de préstamo inválida', () => {
    renderTarjeta({
      ...prestamo,
      fechaPrestamo: 'incorrecta',
    })

    expect(
      screen.getByText('Préstamo: Fecha inválida'),
    ).toBeInTheDocument()
  })

  test('genera el enlace correcto hacia el libro', () => {
    renderTarjeta()

    expect(
      screen.getByRole('link', {
        name: 'Ver libro El hobbit',
      }),
    ).toHaveAttribute('href', '/libros/1')
  })
})
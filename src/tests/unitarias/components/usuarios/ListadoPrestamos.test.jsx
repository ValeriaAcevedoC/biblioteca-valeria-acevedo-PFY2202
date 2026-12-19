import { describe, test, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import ListadoPrestamos from '../../../../components/usuarios/ListadoPrestamos'

describe('Componente ListadoPrestamos', () => {
  const prestamos = [
    {
      id: 1,
      estado: 'activo',
      fechaPrestamo: '2026-12-05',
      fechaDevolucion: '2026-12-19',
      libro: {
        id: 1,
        titulo: 'El hobbit',
        autor: 'J. R. R. Tolkien',
        isbn: '9780547928227',
      },
    },
    {
      id: 2,
      estado: 'devuelto',
      fechaPrestamo: '2026-11-01',
      fechaDevolucion: '2026-11-15',
      libro: {
        id: 2,
        titulo: 'Jane Eyre',
        autor: 'Charlotte Brontë',
        isbn: '9780141441146',
      },
    },
  ]

  function renderListado(datos = prestamos) {
    return render(
      <MemoryRouter>
        <ListadoPrestamos prestamos={datos} />
      </MemoryRouter>,
    )
  }

  test('muestra el encabezado del historial de préstamos', () => {
    renderListado()

    expect(
      screen.getByRole('heading', {
        name: 'Historial de préstamos',
        level: 2,
      }),
    ).toBeInTheDocument()
  })

  test('muestra el mensaje descriptivo de la sección', () => {
    renderListado()

    expect(
      screen.getByText(
        'Consulta los libros prestados y devueltos por este usuario.',
      ),
    ).toBeInTheDocument()
  })

  test('renderiza una tarjeta por cada préstamo', () => {
    renderListado()

    expect(
      screen.getAllByRole('article'),
    ).toHaveLength(2)
  })

  test('muestra los títulos de los libros prestados', () => {
    renderListado()

    expect(
      screen.getByRole('heading', {
        name: 'El hobbit',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        name: 'Jane Eyre',
      }),
    ).toBeInTheDocument()
  })

  test('muestra préstamos activos y devueltos', () => {
    renderListado()

    expect(
      screen.getByText('Activo'),
    ).toBeInTheDocument()

    expect(
      screen.getByText('Devuelto'),
    ).toBeInTheDocument()
  })

  test('muestra el estado vacío cuando no existen préstamos', () => {
    renderListado([])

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
  })

  test('no renderiza tarjetas cuando no existen préstamos', () => {
    renderListado([])

    expect(
      screen.queryByRole('article'),
    ).not.toBeInTheDocument()
  })

  test('genera enlaces individuales hacia los libros', () => {
    renderListado()

    expect(
      screen.getByRole('link', {
        name: 'Ver libro El hobbit',
      }),
    ).toHaveAttribute('href', '/libros/1')

    expect(
      screen.getByRole('link', {
        name: 'Ver libro Jane Eyre',
      }),
    ).toHaveAttribute('href', '/libros/2')
  })
})
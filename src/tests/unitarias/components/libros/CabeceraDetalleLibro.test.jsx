import { describe, test, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import CabeceraDetalleLibro from '../../../../components/libros/CabeceraDetalleLibro'

describe('Componente CabeceraDetalleLibro', () => {
  const libro = {
    id: 1,
    titulo: 'El hobbit',
    autor: 'J. R. R. Tolkien',
    isbn: '9780547928227',
    genero: 'Fantasía',
    generoId: 'fantasia',
    copiasTotales: 5,
    copiasPrestadas: 2,
    copiasDisponibles: 3,
  }

  test('muestra el título como encabezado principal', () => {
    render(<CabeceraDetalleLibro libro={libro} />)

    expect(
      screen.getByRole('heading', {
        name: 'El hobbit',
        level: 1,
      }),
    ).toBeInTheDocument()
  })

  test('muestra el género literario', () => {
    render(<CabeceraDetalleLibro libro={libro} />)

    expect(
      screen.getByText('Fantasía'),
    ).toBeInTheDocument()
  })

  test('muestra el autor del libro', () => {
    render(<CabeceraDetalleLibro libro={libro} />)

    expect(
      screen.getAllByText('J. R. R. Tolkien'),
    ).toHaveLength(2)
  })

  test('muestra el ISBN del libro', () => {
    render(<CabeceraDetalleLibro libro={libro} />)

    expect(
      screen.getByText('ISBN: 9780547928227'),
    ).toBeInTheDocument()
  })

  test('muestra la sección de disponibilidad', () => {
    render(<CabeceraDetalleLibro libro={libro} />)

    expect(
      screen.getByRole('heading', {
        name: 'Disponibilidad de ejemplares',
        level: 2,
      }),
    ).toBeInTheDocument()
  })

  test('renderiza la portada y el título principal', () => {
    render(<CabeceraDetalleLibro libro={libro} />)

    expect(
      screen.getAllByText('El hobbit'),
    ).toHaveLength(2)
  })

  test('muestra correctamente el porcentaje disponible', () => {
    render(<CabeceraDetalleLibro libro={libro} />)

    expect(
      screen.getByRole('progressbar'),
    ).toHaveAttribute('aria-valuenow', '60')
  })
})
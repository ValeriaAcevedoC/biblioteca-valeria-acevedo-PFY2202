import { describe, test, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import TarjetaLibro from '../../../../components/libros/TarjetaLibro'

describe('Componente TarjetaLibro', () => {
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

  function renderTarjeta(datos = libro) {
    return render(
      <MemoryRouter>
        <TarjetaLibro libro={datos} />
      </MemoryRouter>,
    )
  }

  test('muestra el título del libro', () => {
    renderTarjeta()

    expect(
      screen.getByRole('heading', {
        name: 'El hobbit',
      }),
    ).toBeInTheDocument()
  })

  test('muestra el autor del libro', () => {
    renderTarjeta()

    expect(
      screen.getAllByText('J. R. R. Tolkien'),
    ).toHaveLength(2)
  })

  test('muestra el género literario', () => {
    renderTarjeta()

    expect(
      screen.getByText('Fantasía'),
    ).toBeInTheDocument()
  })

  test('muestra el ISBN del libro', () => {
    renderTarjeta()

    expect(
      screen.getByText('ISBN: 9780547928227'),
    ).toBeInTheDocument()
  })

  test('muestra la disponibilidad de ejemplares', () => {
    renderTarjeta()

    expect(
      screen.getByText('Disponible'),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('progressbar'),
    ).toHaveAttribute('aria-valuenow', '60')
  })

  test('muestra el estado sin disponibilidad', () => {
    renderTarjeta({
      ...libro,
      copiasPrestadas: 5,
      copiasDisponibles: 0,
    })

    expect(
      screen.getByText('Sin disponibilidad'),
    ).toBeInTheDocument()
  })

  test('genera el enlace correcto hacia el detalle', () => {
    renderTarjeta()

    expect(
      screen.getByRole('link', {
        name: 'Ver detalle de El hobbit',
      }),
    ).toHaveAttribute('href', '/libros/1')
  })

  test('utiliza una estructura semántica de artículo', () => {
    renderTarjeta()

    expect(
      screen.getByRole('article'),
    ).toBeInTheDocument()
  })
})
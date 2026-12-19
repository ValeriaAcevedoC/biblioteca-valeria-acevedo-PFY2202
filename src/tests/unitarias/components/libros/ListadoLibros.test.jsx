import { describe, test, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import ListadoLibros from '../../../../components/libros/ListadoLibros'

describe('Componente ListadoLibros', () => {
  const libros = [
    {
      id: 1,
      titulo: 'El hobbit',
      autor: 'J. R. R. Tolkien',
      isbn: '9780547928227',
      genero: 'Fantasía',
      generoId: 'fantasia',
      copiasTotales: 5,
      copiasPrestadas: 2,
      copiasDisponibles: 3,
    },
    {
      id: 2,
      titulo: 'Jane Eyre',
      autor: 'Charlotte Brontë',
      isbn: '9780141441146',
      genero: 'Romance',
      generoId: 'romance',
      copiasTotales: 4,
      copiasPrestadas: 1,
      copiasDisponibles: 3,
    },
  ]

  function renderListado(datos = libros) {
    return render(
      <MemoryRouter>
        <ListadoLibros libros={datos} />
      </MemoryRouter>,
    )
  }

  test('muestra la cantidad de libros encontrados', () => {
    renderListado()

    expect(
      screen.getByText('Mostrando 2 libros'),
    ).toBeInTheDocument()
  })

  test('renderiza una tarjeta por cada libro', () => {
    renderListado()

    expect(
      screen.getAllByRole('article'),
    ).toHaveLength(2)
  })

  test('muestra los títulos de todos los libros', () => {
    renderListado()

    expect(
      screen.getByRole('heading', { name: 'El hobbit' }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', { name: 'Jane Eyre' }),
    ).toBeInTheDocument()
  })

  test('muestra un estado vacío cuando no existen libros', () => {
    renderListado([])

    expect(
      screen.getByRole('heading', {
        name: 'No encontramos libros',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByText(
        'No hay libros disponibles para este género.',
      ),
    ).toBeInTheDocument()
  })

  test('no renderiza tarjetas cuando el listado está vacío', () => {
    renderListado([])

    expect(
      screen.queryByRole('article'),
    ).not.toBeInTheDocument()
  })

  test('notifica los cambios del listado mediante aria-live', () => {
    renderListado()

    expect(
      screen.getByText('Mostrando 2 libros'),
    ).toHaveAttribute('aria-live', 'polite')
  })

  test('genera enlaces individuales para cada libro', () => {
    renderListado()

    expect(
      screen.getByRole('link', {
        name: 'Ver detalle de El hobbit',
      }),
    ).toHaveAttribute('href', '/libros/1')

    expect(
      screen.getByRole('link', {
        name: 'Ver detalle de Jane Eyre',
      }),
    ).toHaveAttribute('href', '/libros/2')
  })
})
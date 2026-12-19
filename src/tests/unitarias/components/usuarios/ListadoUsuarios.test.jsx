import { describe, test, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import ListadoUsuarios from '../../../../components/usuarios/ListadoUsuarios'

describe('Componente ListadoUsuarios', () => {
  const usuarios = [
    {
      id: 1,
      nombre: 'Camila González',
      correo: 'camila@example.com',
      prestamosActivos: 2,
      prestamosDevueltos: 1,
    },
    {
      id: 2,
      nombre: 'Matías Rodríguez',
      correo: 'matias@example.com',
      prestamosActivos: 2,
      prestamosDevueltos: 0,
    },
  ]

  function renderListado(datos = usuarios) {
    return render(
      <MemoryRouter>
        <ListadoUsuarios usuarios={datos} />
      </MemoryRouter>,
    )
  }

  test('muestra la cantidad de usuarios registrados', () => {
    renderListado()

    expect(
      screen.getByText('Mostrando 2 usuarios'),
    ).toBeInTheDocument()
  })

  test('renderiza una tarjeta por cada usuario', () => {
    renderListado()

    expect(
      screen.getAllByRole('article'),
    ).toHaveLength(2)
  })

  test('muestra los nombres de todos los usuarios', () => {
    renderListado()

    expect(
      screen.getByRole('heading', {
        name: 'Camila González',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        name: 'Matías Rodríguez',
      }),
    ).toBeInTheDocument()
  })

  test('muestra los correos de los usuarios', () => {
    renderListado()

    expect(
      screen.getByText('camila@example.com'),
    ).toBeInTheDocument()

    expect(
      screen.getByText('matias@example.com'),
    ).toBeInTheDocument()
  })

  test('notifica los cambios del listado mediante aria-live', () => {
    renderListado()

    expect(
      screen.getByText('Mostrando 2 usuarios'),
    ).toHaveAttribute('aria-live', 'polite')
  })

  test('muestra el estado vacío cuando no existen usuarios', () => {
    renderListado([])

    expect(
      screen.getByRole('heading', {
        name: 'No hay usuarios',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByText('No encontramos usuarios registrados.'),
    ).toBeInTheDocument()
  })

  test('no renderiza tarjetas cuando el listado está vacío', () => {
    renderListado([])

    expect(
      screen.queryByRole('article'),
    ).not.toBeInTheDocument()
  })

  test('genera enlaces individuales hacia cada usuario', () => {
    renderListado()

    expect(
      screen.getByRole('link', {
        name: 'Ver préstamos de Camila González',
      }),
    ).toHaveAttribute('href', '/usuarios/1')

    expect(
      screen.getByRole('link', {
        name: 'Ver préstamos de Matías Rodríguez',
      }),
    ).toHaveAttribute('href', '/usuarios/2')
  })
})
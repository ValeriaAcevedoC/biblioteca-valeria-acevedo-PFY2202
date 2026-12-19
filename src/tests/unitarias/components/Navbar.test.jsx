import { describe, test, expect } from '@jest/globals'

import {
  render,
  screen,
  fireEvent,
} from '@testing-library/react'

import { MemoryRouter } from 'react-router'
import Navbar from '../../../components/Navbar'

function renderNavbar(ruta = '/') {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <Navbar />
    </MemoryRouter>,
  )
}

describe('Componente Navbar', () => {
  test('muestra el nombre de la biblioteca', () => {
    renderNavbar()

    expect(
      screen.getByText('Lecturas para Todos'),
    ).toBeInTheDocument()
  })

  test('muestra una navegación accesible', () => {
    renderNavbar()

    expect(
      screen.getByRole('navigation', {
        name: 'Navegación principal',
      }),
    ).toBeInTheDocument()
  })

  test('muestra los tres enlaces principales', () => {
    renderNavbar()

    expect(
      screen.getByRole('link', { name: 'Inicio' }),
    ).toHaveAttribute('href', '/')

    expect(
      screen.getByRole('link', { name: 'Libros' }),
    ).toHaveAttribute('href', '/libros')

    expect(
      screen.getByRole('link', { name: 'Usuarios' }),
    ).toHaveAttribute('href', '/usuarios')
  })

  test('marca Inicio como ruta activa', () => {
    renderNavbar('/')

    expect(
      screen.getByRole('link', { name: 'Inicio' }),
    ).toHaveAttribute('aria-current', 'page')
  })

  test('marca Libros como ruta activa', () => {
    renderNavbar('/libros')

    expect(
      screen.getByRole('link', { name: 'Libros' }),
    ).toHaveAttribute('aria-current', 'page')
  })

  test('marca Usuarios como ruta activa', () => {
    renderNavbar('/usuarios')

    expect(
      screen.getByRole('link', { name: 'Usuarios' }),
    ).toHaveAttribute('aria-current', 'page')
  })

  test('mantiene Libros activo en una ruta de detalle', () => {
    renderNavbar('/libros/1')

    expect(
      screen.getByRole('link', { name: 'Libros' }),
    ).toHaveAttribute('aria-current', 'page')

    expect(
      screen.getByRole('link', { name: 'Inicio' }),
    ).not.toHaveAttribute('aria-current')
  })

  test('actualiza la navegación al seleccionar Usuarios', () => {
    renderNavbar()

    fireEvent.click(
      screen.getByRole('link', { name: 'Usuarios' }),
    )

    expect(
      screen.getByRole('link', { name: 'Usuarios' }),
    ).toHaveAttribute('aria-current', 'page')

    expect(
      screen.getByRole('link', { name: 'Inicio' }),
    ).not.toHaveAttribute('aria-current')
  })
})
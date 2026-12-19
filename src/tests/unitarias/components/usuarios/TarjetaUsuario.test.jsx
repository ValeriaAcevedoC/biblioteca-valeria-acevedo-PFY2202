import { describe, test, expect } from '@jest/globals'
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import TarjetaUsuario from '../../../../components/usuarios/TarjetaUsuario'

describe('Componente TarjetaUsuario', () => {
  const usuario = {
    id: 1,
    nombre: 'Camila González',
    correo: 'camila@example.com',
    prestamosActivos: 2,
    prestamosDevueltos: 1,
  }

  function renderTarjeta(datos = usuario) {
    return render(
      <MemoryRouter>
        <TarjetaUsuario usuario={datos} />
      </MemoryRouter>,
    )
  }

  test('renderiza una estructura semántica de artículo', () => {
    renderTarjeta()

    expect(
      screen.getByRole('article'),
    ).toBeInTheDocument()
  })

  test('muestra el nombre del usuario', () => {
    renderTarjeta()

    expect(
      screen.getByRole('heading', {
        name: 'Camila González',
        level: 2,
      }),
    ).toBeInTheDocument()
  })

  test('muestra el correo electrónico', () => {
    renderTarjeta()

    expect(
      screen.getByText('camila@example.com'),
    ).toBeInTheDocument()
  })

  test('muestra la cantidad de préstamos activos', () => {
    renderTarjeta()

    const seccion = screen.getByText('Préstamos activos')
      .parentElement

    expect(
      within(seccion).getByText('2'),
    ).toBeInTheDocument()
  })

  test('muestra la cantidad de préstamos devueltos', () => {
    renderTarjeta()

    const seccion = screen.getByText('Devueltos')
      .parentElement

    expect(
      within(seccion).getByText('1'),
    ).toBeInTheDocument()
  })

  test('muestra cero cuando no existen préstamos', () => {
    renderTarjeta({
      ...usuario,
      prestamosActivos: 0,
      prestamosDevueltos: 0,
    })

    expect(screen.getAllByText('0')).toHaveLength(2)
  })

  test('genera el enlace correcto hacia el detalle del usuario', () => {
    renderTarjeta()

    expect(
      screen.getByRole('link', {
        name: 'Ver préstamos de Camila González',
      }),
    ).toHaveAttribute('href', '/usuarios/1')
  })

  test('genera un enlace diferente para otro usuario', () => {
    renderTarjeta({
      ...usuario,
      id: 8,
      nombre: 'Vicente Muñoz',
    })

    expect(
      screen.getByRole('link', {
        name: 'Ver préstamos de Vicente Muñoz',
      }),
    ).toHaveAttribute('href', '/usuarios/8')
  })
})
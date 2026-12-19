import { describe, test, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import CabeceraDetalleUsuario from '../../../../components/usuarios/CabeceraDetalleUsuario'

describe('Componente CabeceraDetalleUsuario', () => {
  const usuario = {
    id: 1,
    nombre: 'Camila González',
    correo: 'camila@example.com',
  }

  test('muestra el texto Perfil del lector', () => {
    render(<CabeceraDetalleUsuario usuario={usuario} />)

    expect(
      screen.getByText('Perfil del lector'),
    ).toBeInTheDocument()
  })

  test('muestra el nombre como encabezado principal', () => {
    render(<CabeceraDetalleUsuario usuario={usuario} />)

    expect(
      screen.getByRole('heading', {
        name: 'Camila González',
        level: 1,
      }),
    ).toBeInTheDocument()
  })

  test('muestra el correo electrónico', () => {
    render(<CabeceraDetalleUsuario usuario={usuario} />)

    expect(
      screen.getByText('camila@example.com'),
    ).toBeInTheDocument()
  })

  test('actualiza la información al cambiar de usuario', () => {
    const { rerender } = render(
      <CabeceraDetalleUsuario usuario={usuario} />,
    )

    rerender(
      <CabeceraDetalleUsuario
        usuario={{
          id: 2,
          nombre: 'Matías Rodríguez',
          correo: 'matias@example.com',
        }}
      />,
    )

    expect(
      screen.getByRole('heading', {
        name: 'Matías Rodríguez',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByText('matias@example.com'),
    ).toBeInTheDocument()

    expect(
      screen.queryByText('Camila González'),
    ).not.toBeInTheDocument()
  })

  test('oculta los iconos decorativos a lectores de pantalla', () => {
    const { container } = render(
      <CabeceraDetalleUsuario usuario={usuario} />,
    )

    const iconos = container.querySelectorAll('svg')

    expect(iconos).toHaveLength(2)

    iconos.forEach((icono) => {
      expect(icono).toHaveAttribute('aria-hidden', 'true')
    })
  })
})
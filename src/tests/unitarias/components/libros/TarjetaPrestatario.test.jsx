import { describe, test, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import TarjetaPrestatario from '../../../../components/libros/TarjetaPrestatario'

describe('Componente TarjetaPrestatario', () => {
  const usuario = {
    id: 1,
    nombre: 'Camila González',
    correo: 'camila@example.com',
    fechaPrestamo: '2026-12-05',
    fechaDevolucion: '2026-12-19',
  }

  test('muestra el nombre del usuario', () => {
    render(<TarjetaPrestatario usuario={usuario} />)

    expect(
      screen.getByRole('heading', {
        name: 'Camila González',
      }),
    ).toBeInTheDocument()
  })

  test('muestra el correo electrónico', () => {
    render(<TarjetaPrestatario usuario={usuario} />)

    expect(
      screen.getByText('camila@example.com'),
    ).toBeInTheDocument()
  })

  test('indica que el préstamo está activo', () => {
    render(<TarjetaPrestatario usuario={usuario} />)

    expect(
      screen.getByText('Préstamo activo'),
    ).toBeInTheDocument()
  })

  test('muestra la fecha de préstamo formateada', () => {
    render(<TarjetaPrestatario usuario={usuario} />)

    expect(
      screen.getByText('Préstamo: 05-12-2026'),
    ).toBeInTheDocument()
  })

  test('muestra la fecha de devolución formateada', () => {
    render(<TarjetaPrestatario usuario={usuario} />)

    expect(
      screen.getByText('Devolución: 19-12-2026'),
    ).toBeInTheDocument()
  })

  test('maneja una fecha de devolución ausente', () => {
    render(
      <TarjetaPrestatario
        usuario={{
          ...usuario,
          fechaDevolucion: null,
        }}
      />,
    )

    expect(
      screen.getByText('Devolución: Sin fecha'),
    ).toBeInTheDocument()
  })

  test('maneja una fecha de préstamo inválida', () => {
    render(
      <TarjetaPrestatario
        usuario={{
          ...usuario,
          fechaPrestamo: 'incorrecta',
        }}
      />,
    )

    expect(
      screen.getByText('Préstamo: Fecha inválida'),
    ).toBeInTheDocument()
  })
})
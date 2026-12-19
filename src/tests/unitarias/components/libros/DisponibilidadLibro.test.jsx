import { describe, test, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import DisponibilidadLibro from '../../../../components/libros/DisponibilidadLibro'

describe('Componente DisponibilidadLibro', () => {
  const libro = {
    copiasTotales: 5,
    copiasPrestadas: 2,
    copiasDisponibles: 3,
  }

  test('muestra el estado disponible', () => {
    render(<DisponibilidadLibro libro={libro} />)

    expect(
      screen.getByText('Disponible'),
    ).toBeInTheDocument()
  })

  test('muestra la cantidad total de ejemplares', () => {
    render(<DisponibilidadLibro libro={libro} />)

    expect(screen.getByText('5')).toBeInTheDocument()
    expect(screen.getByText('Totales')).toBeInTheDocument()
  })

  test('muestra la cantidad de ejemplares prestados', () => {
    render(<DisponibilidadLibro libro={libro} />)

    expect(screen.getByText('2')).toBeInTheDocument()
    expect(screen.getByText('Prestadas')).toBeInTheDocument()
  })

  test('muestra la cantidad de ejemplares disponibles', () => {
    render(<DisponibilidadLibro libro={libro} />)

    expect(screen.getByText('3')).toBeInTheDocument()
    expect(screen.getByText('Disponibles')).toBeInTheDocument()
  })

  test('calcula correctamente el porcentaje disponible', () => {
    render(<DisponibilidadLibro libro={libro} />)

    expect(screen.getByRole('progressbar')).toHaveAttribute(
      'aria-valuenow',
      '60',
    )
  })

  test('muestra el estado sin disponibilidad', () => {
    render(
      <DisponibilidadLibro
        libro={{
          copiasTotales: 5,
          copiasPrestadas: 5,
          copiasDisponibles: 0,
        }}
      />,
    )

    expect(
      screen.getByText('Sin disponibilidad'),
    ).toBeInTheDocument()

    expect(screen.getByRole('progressbar')).toHaveAttribute(
      'aria-valuenow',
      '0',
    )
  })

  test('evita dividir por cero cuando no existen ejemplares', () => {
    render(
      <DisponibilidadLibro
        libro={{
          copiasTotales: 0,
          copiasPrestadas: 0,
          copiasDisponibles: 0,
        }}
      />,
    )

    expect(screen.getByRole('progressbar')).toHaveAttribute(
      'aria-valuenow',
      '0',
    )
  })

  test('redondea correctamente el porcentaje', () => {
    render(
      <DisponibilidadLibro
        libro={{
          copiasTotales: 3,
          copiasPrestadas: 1,
          copiasDisponibles: 2,
        }}
      />,
    )

    expect(screen.getByRole('progressbar')).toHaveAttribute(
      'aria-valuenow',
      '67',
    )
  })
})
import { describe, test, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import EstadoVacio from '../../../components/EstadoVacio'

describe('Componente EstadoVacio', () => {
  test('muestra el título predeterminado', () => {
    render(<EstadoVacio />)

    expect(
      screen.getByRole('heading', {
        name: 'No hay resultados',
      }),
    ).toBeInTheDocument()
  })

  test('muestra el mensaje predeterminado', () => {
    render(<EstadoVacio />)

    expect(
      screen.getByText(
        'No encontramos información disponible.',
      ),
    ).toBeInTheDocument()
  })

  test('permite personalizar el título', () => {
    render(
      <EstadoVacio titulo="No hay libros disponibles" />,
    )

    expect(
      screen.getByRole('heading', {
        name: 'No hay libros disponibles',
      }),
    ).toBeInTheDocument()
  })

  test('permite personalizar el mensaje', () => {
    render(
      <EstadoVacio mensaje="Selecciona otro género." />,
    )

    expect(
      screen.getByText('Selecciona otro género.'),
    ).toBeInTheDocument()
  })
})
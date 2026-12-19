import { describe, test, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import IndicadorCarga from '../../../components/IndicadorCarga'

describe('Componente IndicadorCarga', () => {
  test('muestra el mensaje de carga predeterminado', () => {
    render(<IndicadorCarga />)

    expect(
      screen.getByText('Cargando información...'),
    ).toBeInTheDocument()
  })

  test('permite personalizar el mensaje de carga', () => {
    render(
      <IndicadorCarga mensaje="Cargando libros..." />,
    )

    expect(
      screen.getByText('Cargando libros...'),
    ).toBeInTheDocument()
  })

  test('utiliza un rol accesible para indicar la carga', () => {
    render(<IndicadorCarga />)

    expect(screen.getByRole('status')).toBeInTheDocument()
  })

  test('notifica los cambios mediante aria-live', () => {
    render(<IndicadorCarga />)

    expect(screen.getByRole('status')).toHaveAttribute(
      'aria-live',
      'polite',
    )
  })
})
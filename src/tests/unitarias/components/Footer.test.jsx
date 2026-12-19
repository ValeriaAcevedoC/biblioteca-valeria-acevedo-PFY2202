import { describe, test, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import Footer from '../../../components/Footer'

describe('Componente Footer', () => {
  test('muestra el nombre de la biblioteca', () => {
    render(<Footer />)

    expect(
      screen.getByText('Lecturas para Todos'),
    ).toBeInTheDocument()
  })

  test('muestra el mensaje institucional', () => {
    render(<Footer />)

    expect(
      screen.getByText(
        'Un espacio para aprender, imaginar y descubrir.',
      ),
    ).toBeInTheDocument()
  })

  test('muestra la información del proyecto académico', () => {
    render(<Footer />)

    expect(
      screen.getByText(/Proyecto académico Duoc UC/i),
    ).toBeInTheDocument()
  })

  test('utiliza una estructura semántica accesible', () => {
    render(<Footer />)

    expect(
      screen.getByRole('contentinfo'),
    ).toBeInTheDocument()
  })
})
import { describe, test, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import PortadaLibro from '../../../../components/libros/PortadaLibro'

describe('Componente PortadaLibro', () => {
  const libro = {
    titulo: 'El hobbit',
    autor: 'J. R. R. Tolkien',
    generoId: 'fantasia',
  }

  test('muestra el título del libro', () => {
    render(<PortadaLibro libro={libro} />)

    expect(
      screen.getByText('El hobbit'),
    ).toBeInTheDocument()
  })

  test('muestra el autor del libro', () => {
    render(<PortadaLibro libro={libro} />)

    expect(
      screen.getByText('J. R. R. Tolkien'),
    ).toBeInTheDocument()
  })

  test.each([
    ['fantasia', 'bg-emerald-900'],
    ['romance', 'bg-rose-900'],
    ['misterio', 'bg-slate-800'],
    ['ciencia-ficcion', 'bg-indigo-900'],
  ])('aplica el color correspondiente al género %s', (generoId, color) => {
    const { container } = render(
      <PortadaLibro libro={{ ...libro, generoId }} />,
    )

    expect(container.firstElementChild).toHaveClass(color)
  })

  test('utiliza un color predeterminado para géneros desconocidos', () => {
    const { container } = render(
      <PortadaLibro
        libro={{
          ...libro,
          generoId: 'desconocido',
        }}
      />,
    )

    expect(container.firstElementChild).toHaveClass(
      'bg-biblioteca-oscuro',
    )
  })
})
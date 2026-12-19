import { describe, test, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import ListadoPrestatarios from '../../../../components/libros/ListadoPrestatarios'

describe('Componente ListadoPrestatarios', () => {
  const prestatarios = [
    {
      id: 1,
      nombre: 'Camila González',
      correo: 'camila@example.com',
      fechaPrestamo: '2026-12-05',
      fechaDevolucion: '2026-12-19',
    },
    {
      id: 2,
      nombre: 'Matías Rodríguez',
      correo: 'matias@example.com',
      fechaPrestamo: '2026-12-10',
      fechaDevolucion: '2026-12-24',
    },
  ]

  test('muestra el encabezado de préstamos activos', () => {
    render(
      <ListadoPrestatarios prestatarios={prestatarios} />,
    )

    expect(
      screen.getByRole('heading', {
        name: 'Usuarios con préstamos activos',
      }),
    ).toBeInTheDocument()
  })

  test('muestra el mensaje descriptivo de la sección', () => {
    render(
      <ListadoPrestatarios prestatarios={prestatarios} />,
    )

    expect(
      screen.getByText(
        'Consulta quiénes tienen ejemplares de este libro.',
      ),
    ).toBeInTheDocument()
  })

  test('renderiza una tarjeta por cada prestatario', () => {
    render(
      <ListadoPrestatarios prestatarios={prestatarios} />,
    )

    expect(
      screen.getAllByRole('article'),
    ).toHaveLength(2)
  })

  test('muestra los nombres de todos los prestatarios', () => {
    render(
      <ListadoPrestatarios prestatarios={prestatarios} />,
    )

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

  test('muestra el estado vacío cuando no existen préstamos', () => {
    render(<ListadoPrestatarios prestatarios={[]} />)

    expect(
      screen.getByRole('heading', {
        name: 'Sin préstamos activos',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByText(
        'Actualmente ningún usuario tiene prestado este libro.',
      ),
    ).toBeInTheDocument()
  })

  test('no muestra tarjetas cuando no existen prestatarios', () => {
    render(<ListadoPrestatarios prestatarios={[]} />)

    expect(
      screen.queryByRole('article'),
    ).not.toBeInTheDocument()
  })
})
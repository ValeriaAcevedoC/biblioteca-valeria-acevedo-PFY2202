import { describe, test, expect } from '@jest/globals'
import { render, screen, within } from '@testing-library/react'
import ResumenPrestamos from '../../../../components/usuarios/ResumenPrestamos'

describe('Componente ResumenPrestamos', () => {
  const usuario = {
    id: 1,
    nombre: 'Camila González',
    prestamosActivos: 2,
    prestamosDevueltos: 1,
    prestamos: [
      { id: 1, estado: 'activo' },
      { id: 2, estado: 'activo' },
      { id: 3, estado: 'devuelto' },
    ],
  }

  function obtenerTarjeta(titulo) {
    return screen.getByText(titulo).closest('article')
  }

  test('muestra una región accesible para el resumen', () => {
    render(<ResumenPrestamos usuario={usuario} />)

    expect(
      screen.getByRole('region', {
        name: 'Resumen de préstamos',
      }),
    ).toBeInTheDocument()
  })

  test('renderiza tres tarjetas de estadísticas', () => {
    render(<ResumenPrestamos usuario={usuario} />)

    expect(
      screen.getAllByRole('article'),
    ).toHaveLength(3)
  })

  test('muestra la cantidad total de préstamos', () => {
    render(<ResumenPrestamos usuario={usuario} />)

    expect(
      within(obtenerTarjeta('Préstamos totales')).getByText('3'),
    ).toBeInTheDocument()
  })

  test('muestra la cantidad de préstamos activos', () => {
    render(<ResumenPrestamos usuario={usuario} />)

    expect(
      within(obtenerTarjeta('Préstamos activos')).getByText('2'),
    ).toBeInTheDocument()
  })

  test('muestra la cantidad de préstamos devueltos', () => {
    render(<ResumenPrestamos usuario={usuario} />)

    expect(
      within(obtenerTarjeta('Préstamos devueltos')).getByText('1'),
    ).toBeInTheDocument()
  })

  test('muestra cero cuando el usuario no tiene préstamos', () => {
    render(
      <ResumenPrestamos
        usuario={{
          ...usuario,
          prestamos: [],
          prestamosActivos: 0,
          prestamosDevueltos: 0,
        }}
      />,
    )

    expect(screen.getAllByText('0')).toHaveLength(3)
  })

  test('actualiza las estadísticas cuando cambian los préstamos', () => {
    const { rerender } = render(
      <ResumenPrestamos usuario={usuario} />,
    )

    rerender(
      <ResumenPrestamos
        usuario={{
          ...usuario,
          prestamosActivos: 1,
          prestamosDevueltos: 2,
        }}
      />,
    )

    expect(
      within(obtenerTarjeta('Préstamos activos')).getByText('1'),
    ).toBeInTheDocument()

    expect(
      within(obtenerTarjeta('Préstamos devueltos')).getByText('2'),
    ).toBeInTheDocument()
  })
})
import { render, screen, within } from '@testing-library/react'
import { BookOpen } from 'lucide-react'
import TarjetaEstadistica from '../../../../components/inicio/TarjetaEstadistica'

describe('TarjetaEstadistica', () => {
  function renderizarTarjeta(propiedades = {}) {
    return render(
      <TarjetaEstadistica
        titulo="Libros en el catálogo"
        cantidad={24}
        icono={BookOpen}
        {...propiedades}
      />,
    )
  }

  test('muestra el título de la estadística', () => {
    renderizarTarjeta()

    expect(
      screen.getByRole('heading', {
        name: 'Libros en el catálogo',
        level: 3,
      }),
    ).toBeInTheDocument()
  })

  test('muestra correctamente la cantidad', () => {
    renderizarTarjeta()

    expect(screen.getByText('24')).toBeInTheDocument()
  })

  test('permite mostrar una cantidad igual a cero', () => {
    renderizarTarjeta({ cantidad: 0 })

    expect(screen.getByText('0')).toBeInTheDocument()
  })

  test('permite mostrar cantidades grandes', () => {
    renderizarTarjeta({ cantidad: 1500 })

    expect(screen.getByText('1500')).toBeInTheDocument()
  })

  test('utiliza un artículo como contenedor semántico', () => {
    renderizarTarjeta()

    expect(screen.getByRole('article')).toBeInTheDocument()
  })

  test('renderiza el icono como elemento decorativo', () => {
    renderizarTarjeta()

    const icono = screen
      .getByRole('article')
      .querySelector('svg')

    expect(icono).toBeInTheDocument()
    expect(icono).toHaveAttribute('aria-hidden', 'true')
  })

  test('agrupa el título y la cantidad dentro de la tarjeta', () => {
    renderizarTarjeta()

    const tarjeta = within(screen.getByRole('article'))

    expect(
      tarjeta.getByText('Libros en el catálogo'),
    ).toBeInTheDocument()

    expect(tarjeta.getByText('24')).toBeInTheDocument()
  })

  test('permite reutilizar la tarjeta con otras estadísticas', () => {
    renderizarTarjeta({
      titulo: 'Usuarios registrados',
      cantidad: 8,
    })

    expect(
      screen.getByText('Usuarios registrados'),
    ).toBeInTheDocument()

    expect(screen.getByText('8')).toBeInTheDocument()
  })

  test('actualiza los datos cuando cambian las propiedades', () => {
    const { rerender } = renderizarTarjeta()

    rerender(
      <TarjetaEstadistica
        titulo="Préstamos activos"
        cantidad={10}
        icono={BookOpen}
      />,
    )

    expect(
      screen.getByText('Préstamos activos'),
    ).toBeInTheDocument()

    expect(screen.getByText('10')).toBeInTheDocument()

    expect(screen.queryByText('24')).not.toBeInTheDocument()
  })
})
import { jest } from '@jest/globals'
import {
  render,
  screen,
  fireEvent,
  within,
} from '@testing-library/react'

const useEstadisticasMock = jest.fn()

jest.unstable_mockModule(
  '../../../../hooks/useEstadisticas',
  () => ({
    useEstadisticas: useEstadisticasMock,
  }),
)

const { default: EstadisticasBiblioteca } = await import(
  '../../../../components/inicio/EstadisticasBiblioteca'
)

describe('EstadisticasBiblioteca', () => {
  const reintentar = jest.fn()

  const datos = {
    totalLibros: 24,
    totalUsuarios: 8,
    ejemplaresDisponibles: 84,
    prestamosActivos: 10,
  }

  beforeEach(() => {
    jest.clearAllMocks()

    useEstadisticasMock.mockReturnValue({
      datos,
      cargando: false,
      error: null,
      reintentar,
    })
  })

  test('muestra el encabezado de la sección', () => {
    render(<EstadisticasBiblioteca />)

    expect(
      screen.getByText('Nuestra biblioteca en cifras'),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        name: 'Una comunidad que crece',
      }),
    ).toBeInTheDocument()
  })

  test('muestra la descripción de la sección', () => {
    render(<EstadisticasBiblioteca />)

    expect(
      screen.getByText(
        'Conoce nuestra colección y actividad lectora.',
      ),
    ).toBeInTheDocument()
  })

  test('renderiza las cuatro tarjetas de estadísticas', () => {
    render(<EstadisticasBiblioteca />)

    expect(screen.getAllByRole('article')).toHaveLength(4)
  })

  test.each([
    ['Libros en el catálogo', '24'],
    ['Usuarios registrados', '8'],
    ['Ejemplares disponibles', '84'],
    ['Préstamos activos', '10'],
  ])('muestra correctamente %s', (titulo, cantidad) => {
    render(<EstadisticasBiblioteca />)

    const tarjeta = screen
      .getByRole('heading', { name: titulo })
      .closest('article')

    expect(
      within(tarjeta).getByText(cantidad),
    ).toBeInTheDocument()
  })

  test('muestra el indicador durante la carga', () => {
    useEstadisticasMock.mockReturnValue({
      datos,
      cargando: true,
      error: null,
      reintentar,
    })

    render(<EstadisticasBiblioteca />)

    expect(screen.getByRole('status')).toBeInTheDocument()

    expect(
      screen.getByText('Cargando estadísticas...'),
    ).toBeInTheDocument()

    expect(screen.queryAllByRole('article')).toHaveLength(0)
  })

  test('muestra un mensaje cuando ocurre un error', () => {
    useEstadisticasMock.mockReturnValue({
      datos,
      cargando: false,
      error: new Error('Error al consultar estadísticas'),
      reintentar,
    })

    render(<EstadisticasBiblioteca />)

    expect(screen.getByRole('alert')).toBeInTheDocument()

    expect(
      screen.getByText('Error al consultar estadísticas'),
    ).toBeInTheDocument()
  })

  test('permite reintentar una consulta fallida', () => {
    useEstadisticasMock.mockReturnValue({
      datos,
      cargando: false,
      error: new Error('Error de conexión'),
      reintentar,
    })

    render(<EstadisticasBiblioteca />)

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Reintentar',
      }),
    )

    expect(reintentar).toHaveBeenCalledTimes(1)
  })

  test('no muestra las tarjetas cuando existe un error', () => {
    useEstadisticasMock.mockReturnValue({
      datos,
      cargando: false,
      error: new Error('Error de conexión'),
      reintentar,
    })

    render(<EstadisticasBiblioteca />)

    expect(screen.queryAllByRole('article')).toHaveLength(0)
  })

  test('muestra estadísticas en cero cuando no existen registros', () => {
    useEstadisticasMock.mockReturnValue({
      datos: {
        totalLibros: 0,
        totalUsuarios: 0,
        ejemplaresDisponibles: 0,
        prestamosActivos: 0,
      },
      cargando: false,
      error: null,
      reintentar,
    })

    render(<EstadisticasBiblioteca />)

    expect(screen.getAllByText('0')).toHaveLength(4)
  })

  test('no muestra indicadores de carga ni errores cuando hay datos', () => {
    render(<EstadisticasBiblioteca />)

    expect(screen.queryByRole('status')).not.toBeInTheDocument()

    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
import { describe, test, expect } from '@jest/globals'
import { calcularEstadisticas } from '../../utils/calcularEstadisticas'

describe('calcularEstadisticas', () => {
  test('retorna cero cuando no recibe datos', () => {
    expect(calcularEstadisticas()).toEqual({
      totalLibros: 0,
      totalUsuarios: 0,
      ejemplaresDisponibles: 0,
      prestamosActivos: 0,
    })
  })

  test('calcula correctamente el total de libros', () => {
    const libros = [
      { copiasDisponibles: 3 },
      { copiasDisponibles: 5 },
    ]

    const resultado = calcularEstadisticas(libros, [])

    expect(resultado.totalLibros).toBe(2)
  })

  test('calcula correctamente los ejemplares disponibles', () => {
    const libros = [
      { copiasDisponibles: 3 },
      { copiasDisponibles: 5 },
      { copiasDisponibles: 0 },
    ]

    const resultado = calcularEstadisticas(libros, [])

    expect(resultado.ejemplaresDisponibles).toBe(8)
  })

  test('calcula correctamente el total de usuarios', () => {
    const usuarios = [
      { prestamosActivos: 2 },
      { prestamosActivos: 1 },
    ]

    const resultado = calcularEstadisticas([], usuarios)

    expect(resultado.totalUsuarios).toBe(2)
  })

  test('calcula correctamente los préstamos activos', () => {
    const usuarios = [
      { prestamosActivos: 2 },
      { prestamosActivos: 3 },
      { prestamosActivos: 0 },
    ]

    const resultado = calcularEstadisticas([], usuarios)

    expect(resultado.prestamosActivos).toBe(5)
  })

  test('calcula todas las estadísticas simultáneamente', () => {
    const libros = [
      { copiasDisponibles: 3 },
      { copiasDisponibles: 4 },
      { copiasDisponibles: 2 },
    ]

    const usuarios = [
      { prestamosActivos: 2 },
      { prestamosActivos: 1 },
    ]

    expect(calcularEstadisticas(libros, usuarios)).toEqual({
      totalLibros: 3,
      totalUsuarios: 2,
      ejemplaresDisponibles: 9,
      prestamosActivos: 3,
    })
  })
})
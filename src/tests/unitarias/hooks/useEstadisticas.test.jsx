import {
  describe,
  test,
  expect,
  jest,
  beforeEach,
  afterEach,
} from '@jest/globals'

import {
  renderHook,
  waitFor,
  act,
} from '@testing-library/react'

import { useEstadisticas } from '../../../hooks/useEstadisticas'
import { cacheConsultas } from '../../../utils/cacheConsultas'

describe('Hook useEstadisticas', () => {
  let fetchMock
  let fallarLibros
  let fallarUsuarios

  const libros = [
    { id: 1, copiasDisponibles: 3 },
    { id: 2, copiasDisponibles: 5 },
  ]

  const usuarios = [
    { id: '1', prestamosActivos: 2 },
    { id: '2', prestamosActivos: 1 },
  ]

  const estadisticas = {
    totalLibros: 2,
    totalUsuarios: 2,
    ejemplaresDisponibles: 8,
    prestamosActivos: 3,
  }

  beforeEach(() => {
    cacheConsultas.limpiar()

    fallarLibros = false
    fallarUsuarios = false

    fetchMock = jest.spyOn(globalThis, 'fetch')

    fetchMock.mockImplementation(async (direccion) => {
      const url = new URL(direccion)

      if (url.pathname === '/api/libros') {
        if (fallarLibros) {
          throw new TypeError('Error de libros')
        }

        return {
          ok: true,
          status: 200,
          json: async () => libros,
        }
      }

      if (fallarUsuarios) {
        throw new TypeError('Error de usuarios')
      }

      return {
        ok: true,
        status: 200,
        json: async () => ({
          data: { usuarios },
        }),
      }
    })
  })

  afterEach(() => {
    jest.restoreAllMocks()
    cacheConsultas.limpiar()
  })

  test('inicia con estadísticas en cero y estado de carga', async () => {
    const { result } = renderHook(useEstadisticas)

    expect(result.current.cargando).toBe(true)

    expect(result.current.datos).toEqual({
      totalLibros: 0,
      totalUsuarios: 0,
      ejemplaresDisponibles: 0,
      prestamosActivos: 0,
    })

    await waitFor(() => {
      expect(result.current.cargando).toBe(false)
    })
  })

  test('calcula correctamente todas las estadísticas', async () => {
    const { result } = renderHook(useEstadisticas)

    await waitFor(() => {
      expect(result.current.datos).toEqual(estadisticas)
    })

    expect(result.current.cargando).toBe(false)
    expect(result.current.error).toBeNull()
  })

  test('maneja errores en el servicio de libros', async () => {
    fallarLibros = true

    const { result } = renderHook(useEstadisticas)

    await waitFor(() => {
      expect(result.current.cargando).toBe(false)

      expect(result.current.error).toMatchObject({
        codigo: 'NETWORK_ERROR',
      })
    })
  })

  test('maneja errores en el servicio de usuarios', async () => {
    fallarUsuarios = true

    const { result } = renderHook(useEstadisticas)

    await waitFor(() => {
      expect(result.current.cargando).toBe(false)

      expect(result.current.error).toMatchObject({
        codigo: 'NETWORK_ERROR',
      })
    })
  })

  test('reintenta únicamente la consulta de libros fallida', async () => {
    fallarLibros = true

    const { result } = renderHook(useEstadisticas)

    await waitFor(() => {
      expect(result.current.cargando).toBe(false)
      expect(result.current.error).not.toBeNull()
    })

    fallarLibros = false

    act(() => {
      result.current.reintentar()
    })

    await waitFor(() => {
      expect(result.current.datos).toEqual(estadisticas)
    })

    expect(result.current.error).toBeNull()
    expect(fetchMock).toHaveBeenCalledTimes(3)
  })

  test('reintenta únicamente la consulta de usuarios fallida', async () => {
    fallarUsuarios = true

    const { result } = renderHook(useEstadisticas)

    await waitFor(() => {
      expect(result.current.cargando).toBe(false)
      expect(result.current.error).not.toBeNull()
    })

    fallarUsuarios = false

    act(() => {
      result.current.reintentar()
    })

    await waitFor(() => {
      expect(result.current.datos).toEqual(estadisticas)
    })

    expect(result.current.error).toBeNull()
    expect(fetchMock).toHaveBeenCalledTimes(3)
  })

  test('no repite consultas exitosas al reintentar', async () => {
    const { result } = renderHook(useEstadisticas)

    await waitFor(() => {
      expect(result.current.cargando).toBe(false)
    })

    act(() => {
      result.current.reintentar()
    })

    expect(fetchMock).toHaveBeenCalledTimes(2)
  })
})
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

import { useUsuarios } from '../../../hooks/useUsuarios'
import { cacheConsultas } from '../../../utils/cacheConsultas'

describe('Hook useUsuarios', () => {
  let fetchMock

  const usuarios = [
    {
      id: '1',
      nombre: 'Camila González',
      prestamosActivos: 2,
    },
    {
      id: '2',
      nombre: 'Matías Rodríguez',
      prestamosActivos: 2,
    },
  ]

  beforeEach(() => {
    cacheConsultas.limpiar()

    fetchMock = jest.spyOn(globalThis, 'fetch')

    fetchMock.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        data: { usuarios },
      }),
    })
  })

  afterEach(() => {
    jest.restoreAllMocks()
    cacheConsultas.limpiar()
  })

  test('inicia cargando los usuarios', async () => {
    const { result } = renderHook(useUsuarios)

    expect(result.current.cargando).toBe(true)

    await waitFor(() => {
      expect(result.current.cargando).toBe(false)
    })
  })

  test('obtiene correctamente los usuarios', async () => {
    const { result } = renderHook(useUsuarios)

    await waitFor(() => {
      expect(result.current.datos).toEqual(usuarios)
    })
  })

  test('permite recibir un listado vacío', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        data: { usuarios: [] },
      }),
    })

    const { result } = renderHook(useUsuarios)

    await waitFor(() => {
      expect(result.current.datos).toEqual([])
    })
  })

  test('maneja errores de conexión', async () => {
    fetchMock.mockRejectedValue(
      new TypeError('Error de conexión'),
    )

    const { result } = renderHook(useUsuarios)

    await waitFor(() => {
      expect(result.current.error).toMatchObject({
        codigo: 'NETWORK_ERROR',
      })
    })
  })

  test('permite recuperarse de un error mediante reintento', async () => {
    fetchMock.mockRejectedValueOnce(
      new TypeError('Error temporal'),
    )

    const { result } = renderHook(useUsuarios)

    await waitFor(() => {
      expect(result.current.error).not.toBeNull()
    })

    act(() => {
      result.current.reintentar()
    })

    await waitFor(() => {
      expect(result.current.datos).toEqual(usuarios)
    })

    expect(result.current.error).toBeNull()
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })
})
import {
  describe,
  test,
  expect,
  jest,
  beforeEach,
  afterEach,
} from '@jest/globals'

import { renderHook, waitFor } from '@testing-library/react'

import { useDetalleUsuario } from '../../../hooks/useDetalleUsuario'
import { cacheConsultas } from '../../../utils/cacheConsultas'

describe('Hook useDetalleUsuario', () => {
  let fetchMock

  const usuario = {
    id: '1',
    nombre: 'Camila González',
    correo: 'camila@example.com',
    prestamosActivos: 2,
    prestamosDevueltos: 1,
    prestamos: [
      {
        id: '1',
        estado: 'Activo',
        libro: {
          id: '1',
          titulo: 'El hobbit',
        },
      },
    ],
  }

  beforeEach(() => {
    cacheConsultas.limpiar()

    fetchMock = jest.spyOn(globalThis, 'fetch')

    fetchMock.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        data: { usuario },
      }),
    })
  })

  afterEach(() => {
    jest.restoreAllMocks()
    cacheConsultas.limpiar()
  })

  test('inicia con el estado de carga activo', async () => {
    const { result } = renderHook(() => useDetalleUsuario(1))

    expect(result.current.cargando).toBe(true)

    await waitFor(() => {
      expect(result.current.cargando).toBe(false)
    })
  })

  test('obtiene los datos y préstamos del usuario', async () => {
    const { result } = renderHook(() => useDetalleUsuario(1))

    await waitFor(() => {
      expect(result.current.datos).toEqual(usuario)
    })

    expect(result.current.error).toBeNull()
  })

  test('envía el identificador mediante GraphQL', async () => {
    const { result } = renderHook(() => useDetalleUsuario(1))

    await waitFor(() => {
      expect(result.current.cargando).toBe(false)
    })

    const opciones = fetchMock.mock.calls[0][1]
    const body = JSON.parse(opciones.body)

    expect(body.variables).toEqual({ id: '1' })
    expect(opciones.method).toBe('POST')
  })

  test('maneja un usuario inexistente', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        errors: [
          {
            message: 'Usuario no encontrado',
            extensions: {
              code: 'NOT_FOUND',
            },
          },
        ],
      }),
    })

    const { result } = renderHook(() => useDetalleUsuario(999))

    await waitFor(() => {
      expect(result.current.error).toMatchObject({
        codigo: 'NOT_FOUND',
      })
    })
  })

  test('actualiza los datos al cambiar el usuario', async () => {
    const otroUsuario = {
      id: '2',
      nombre: 'Matías Rodríguez',
      prestamos: [],
    }

    const { result, rerender } = renderHook(
      ({ id }) => useDetalleUsuario(id),
      {
        initialProps: { id: 1 },
      },
    )

    await waitFor(() => {
      expect(result.current.datos).toEqual(usuario)
    })

    fetchMock.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        data: { usuario: otroUsuario },
      }),
    })

    rerender({ id: 2 })

    await waitFor(() => {
      expect(result.current.datos).toEqual(otroUsuario)
    })
  })
})
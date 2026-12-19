import {
  describe,
  test,
  expect,
  jest,
  beforeEach,
  afterEach,
} from '@jest/globals'

import { renderHook, waitFor } from '@testing-library/react'

import { useDetalleLibro } from '../../../hooks/useDetalleLibro'
import { cacheConsultas } from '../../../utils/cacheConsultas'

describe('Hook useDetalleLibro', () => {
  let fetchMock

  const libro = {
    id: 1,
    titulo: 'El hobbit',
    autor: 'J. R. R. Tolkien',
    copiasDisponibles: 3,
  }

  beforeEach(() => {
    cacheConsultas.limpiar()

    fetchMock = jest.spyOn(globalThis, 'fetch')

    fetchMock.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => libro,
    })
  })

  afterEach(() => {
    jest.restoreAllMocks()
    cacheConsultas.limpiar()
  })

  test('inicia con el estado de carga activo', async () => {
    const { result } = renderHook(() => useDetalleLibro(1))

    expect(result.current.cargando).toBe(true)

    await waitFor(() => {
      expect(result.current.cargando).toBe(false)
    })
  })

  test('obtiene correctamente el detalle del libro', async () => {
    const { result } = renderHook(() => useDetalleLibro(1))

    await waitFor(() => {
      expect(result.current.datos).toEqual(libro)
    })

    expect(result.current.error).toBeNull()
  })

  test('consulta el identificador correcto', async () => {
    const { result } = renderHook(() => useDetalleLibro(1))

    await waitFor(() => {
      expect(result.current.cargando).toBe(false)
    })

    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('/api/libros/1'),
      expect.any(Object),
    )
  })

  test('maneja un libro inexistente', async () => {
    fetchMock.mockResolvedValue({
      ok: false,
      status: 404,
    })

    const { result } = renderHook(() => useDetalleLibro(999))

    await waitFor(() => {
      expect(result.current.error).toMatchObject({
        codigo: 'NOT_FOUND',
        estado: 404,
      })
    })
  })

  test('actualiza el detalle al cambiar el identificador', async () => {
    const otroLibro = {
      id: 2,
      titulo: 'Jane Eyre',
    }

    const { result, rerender } = renderHook(
      ({ id }) => useDetalleLibro(id),
      {
        initialProps: { id: 1 },
      },
    )

    await waitFor(() => {
      expect(result.current.datos).toEqual(libro)
    })

    fetchMock.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => otroLibro,
    })

    rerender({ id: 2 })

    await waitFor(() => {
      expect(result.current.datos).toEqual(otroLibro)
    })
  })
})
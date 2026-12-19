import {
  describe,
  test,
  expect,
  jest,
  beforeEach,
  afterEach,
} from '@jest/globals'

import { act, waitFor } from '@testing-library/react'

import { useCatalogo } from '../../../hooks/useCatalogo'
import { seleccionarGenero } from '../../../store/bibliotecaSlice'
import { cacheConsultas } from '../../../utils/cacheConsultas'
import { renderHookConStore } from '../../helpers/renderConStore'

describe('Hook useCatalogo', () => {
  let fetchMock

  const generos = [
    { id: 1, nombre: 'Fantasía' },
    { id: 2, nombre: 'Romance' },
  ]

  const libros = [
    { id: 1, titulo: 'El hobbit' },
    { id: 2, titulo: 'Jane Eyre' },
  ]

  beforeEach(() => {
    cacheConsultas.limpiar()

    fetchMock = jest.spyOn(globalThis, 'fetch')

    fetchMock.mockImplementation(async (direccion) => {
      const url = new URL(direccion)

      let datos = libros

      if (url.pathname === '/api/generos') {
        datos = generos
      } else if (url.searchParams.get('genero') === 'Fantasía') {
        datos = [libros[0]]
      } else if (url.searchParams.get('genero') === 'Romance') {
        datos = [libros[1]]
      }

      return {
        ok: true,
        status: 200,
        json: async () => datos,
      }
    })
  })

  afterEach(() => {
    jest.restoreAllMocks()
    cacheConsultas.limpiar()
  })

  test('inicia cargando los géneros y libros', async () => {
    const { result } = renderHookConStore(useCatalogo)

    expect(result.current.generos.cargando).toBe(true)
    expect(result.current.libros.cargando).toBe(true)

    await waitFor(() => {
      expect(result.current.generos.cargando).toBe(false)
      expect(result.current.libros.cargando).toBe(false)
    })
  })

  test('obtiene los géneros literarios', async () => {
    const { result } = renderHookConStore(useCatalogo)

    await waitFor(() => {
      expect(result.current.generos.datos).toEqual(generos)
      expect(result.current.libros.cargando).toBe(false)
    })
  })

  test('obtiene todos los libros inicialmente', async () => {
    const { result } = renderHookConStore(useCatalogo)

    await waitFor(() => {
      expect(result.current.libros.datos).toEqual(libros)
      expect(result.current.generos.cargando).toBe(false)
    })
  })

  test('actualiza los libros al seleccionar un género', async () => {
    const { result, store } = renderHookConStore(useCatalogo)

    await waitFor(() => {
      expect(result.current.libros.datos).toEqual(libros)
      expect(result.current.generos.cargando).toBe(false)
    })

    act(() => {
      store.dispatch(seleccionarGenero('Fantasía'))
    })

    await waitFor(() => {
      expect(result.current.libros.datos).toEqual([
        libros[0],
      ])
    })
  })

  test('permite iniciar con un género seleccionado', async () => {
    const { result } = renderHookConStore(useCatalogo, {
      preloadedState: {
        biblioteca: {
          generoSeleccionado: 'Romance',
        },
      },
    })

    await waitFor(() => {
      expect(result.current.libros.datos).toEqual([
        libros[1],
      ])
      expect(result.current.generos.cargando).toBe(false)
    })
  })

  test('maneja errores al consultar el catálogo', async () => {
    fetchMock.mockRejectedValue(
      new TypeError('Error de conexión'),
    )

    const { result } = renderHookConStore(useCatalogo)

    await waitFor(() => {
      expect(result.current.libros.error).toMatchObject({
        codigo: 'NETWORK_ERROR',
      })

      expect(result.current.generos.error).toMatchObject({
        codigo: 'NETWORK_ERROR',
      })
    })
  })
})
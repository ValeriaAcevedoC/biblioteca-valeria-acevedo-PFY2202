import {
  describe,
  test,
  expect,
  jest,
  beforeEach,
} from '@jest/globals'

import {
  renderHook,
  waitFor,
  act,
} from '@testing-library/react'

import { useConsulta } from '../../../hooks/useConsulta'
import { crearCacheConsultas } from '../../../utils/cacheConsultas'
import { crearGestorPeticiones } from '../../../utils/peticionesPendientes'

describe('Hook useConsulta', () => {
  let cache
  let gestor
  let opciones

  beforeEach(() => {
    cache = crearCacheConsultas()
    gestor = crearGestorPeticiones()

    opciones = {
      cache,
      gestor,
    }
  })

  test('inicia con el estado de carga activo', async () => {
    const consulta = jest.fn().mockResolvedValue([])

    const { result } = renderHook(() =>
      useConsulta('libros', consulta, opciones),
    )

    expect(result.current.cargando).toBe(true)
    expect(result.current.datos).toBeNull()
    expect(result.current.error).toBeNull()

    await waitFor(() => {
      expect(result.current.cargando).toBe(false)
    })
  })

  test('obtiene correctamente los datos', async () => {
    const datos = [
      { id: 1, titulo: 'El hobbit' },
    ]

    const consulta = jest.fn().mockResolvedValue(datos)

    const { result } = renderHook(() =>
      useConsulta('libros', consulta, opciones),
    )

    await waitFor(() => {
      expect(result.current.cargando).toBe(false)
    })

    expect(result.current.datos).toEqual(datos)
    expect(result.current.error).toBeNull()
    expect(consulta).toHaveBeenCalledTimes(1)
  })

  test('maneja correctamente una consulta fallida', async () => {
    const error = new Error('Error de conexión')

    const consulta = jest.fn().mockRejectedValue(error)

    const { result } = renderHook(() =>
      useConsulta('libros', consulta, opciones),
    )

    await waitFor(() => {
      expect(result.current.cargando).toBe(false)
    })

    expect(result.current.error).toBe(error)
    expect(result.current.datos).toBeNull()
  })

  test('permite reintentar una consulta fallida', async () => {
    const datos = [
      { id: 1, titulo: 'El hobbit' },
    ]

    const consulta = jest.fn()
      .mockRejectedValueOnce(new Error('Error temporal'))
      .mockResolvedValueOnce(datos)

    const { result } = renderHook(() =>
      useConsulta('libros', consulta, opciones),
    )

    await waitFor(() => {
      expect(result.current.error).not.toBeNull()
    })

    act(() => {
      result.current.reintentar()
    })

    expect(result.current.cargando).toBe(true)
    expect(result.current.error).toBeNull()

    await waitFor(() => {
      expect(result.current.datos).toEqual(datos)
    })

    expect(result.current.cargando).toBe(false)
    expect(consulta).toHaveBeenCalledTimes(2)
  })

  test('reutiliza los datos almacenados en caché', async () => {
    const datos = [
      { id: 1, titulo: 'El hobbit' },
    ]

    cache.guardar('libros', datos)

    const consulta = jest.fn()

    const { result } = renderHook(() =>
      useConsulta('libros', consulta, opciones),
    )

    await waitFor(() => {
      expect(result.current.datos).toEqual(datos)
    })

    expect(consulta).not.toHaveBeenCalled()
    expect(result.current.cargando).toBe(false)
  })

  test('almacena en caché las consultas exitosas', async () => {
    const datos = [
      { id: 1, titulo: 'El hobbit' },
    ]

    const consulta = jest.fn().mockResolvedValue(datos)

    const { result } = renderHook(() =>
      useConsulta('libros', consulta, opciones),
    )

    await waitFor(() => {
      expect(result.current.cargando).toBe(false)
    })

    expect(cache.obtener('libros')).toEqual(datos)
  })

  test('no almacena en caché las consultas fallidas', async () => {
    const consulta = jest.fn().mockRejectedValue(
      new Error('Error de conexión'),
    )

    const { result } = renderHook(() =>
      useConsulta('libros', consulta, opciones),
    )

    await waitFor(() => {
      expect(result.current.cargando).toBe(false)
    })

    expect(cache.obtener('libros')).toBeUndefined()
  })

  test('invalida la caché al reintentar', async () => {
    const datosIniciales = [
      { id: 1, titulo: 'El hobbit' },
    ]

    const datosNuevos = [
      { id: 2, titulo: 'El principito' },
    ]

    cache.guardar('libros', datosIniciales)

    const consulta = jest.fn().mockResolvedValue(datosNuevos)

    const { result } = renderHook(() =>
      useConsulta('libros', consulta, opciones),
    )

    await waitFor(() => {
      expect(result.current.datos).toEqual(datosIniciales)
    })

    expect(consulta).not.toHaveBeenCalled()

    act(() => {
      result.current.reintentar()
    })

    await waitFor(() => {
      expect(result.current.datos).toEqual(datosNuevos)
    })

    expect(consulta).toHaveBeenCalledTimes(1)
    expect(cache.obtener('libros')).toEqual(datosNuevos)
  })

  test('evita duplicar peticiones con la misma clave', async () => {
    const datos = [
      { id: 1, titulo: 'El hobbit' },
    ]

    const consulta = jest.fn().mockResolvedValue(datos)

    const { result: primero } = renderHook(() =>
      useConsulta('libros', consulta, opciones),
    )

    const { result: segundo } = renderHook(() =>
      useConsulta('libros', consulta, opciones),
    )

    await waitFor(() => {
      expect(primero.current.datos).toEqual(datos)
      expect(segundo.current.datos).toEqual(datos)
    })

    expect(consulta).toHaveBeenCalledTimes(1)
  })

  test('actualiza los datos cuando cambia la clave', async () => {
    const consultaFantasia = jest.fn().mockResolvedValue([
      { id: 1, titulo: 'El hobbit' },
    ])

    const consultaRomance = jest.fn().mockResolvedValue([
      { id: 2, titulo: 'Jane Eyre' },
    ])

    const { result, rerender } = renderHook(
      ({ clave, consulta }) =>
        useConsulta(clave, consulta, opciones),
      {
        initialProps: {
          clave: 'libros:Fantasia',
          consulta: consultaFantasia,
        },
      },
    )

    await waitFor(() => {
      expect(result.current.datos).toEqual([
        { id: 1, titulo: 'El hobbit' },
      ])
    })

    rerender({
      clave: 'libros:Romance',
      consulta: consultaRomance,
    })

    expect(result.current.cargando).toBe(true)
    expect(result.current.datos).toBeNull()

    await waitFor(() => {
      expect(result.current.datos).toEqual([
        { id: 2, titulo: 'Jane Eyre' },
      ])
    })

    expect(consultaFantasia).toHaveBeenCalledTimes(1)
    expect(consultaRomance).toHaveBeenCalledTimes(1)
  })

  test('ignora respuestas antiguas cuando cambia la clave', async () => {
    let resolverConsultaAntigua

    const consultaAntigua = jest.fn(() =>
      new Promise((resolve) => {
        resolverConsultaAntigua = resolve
      }),
    )

    const datosNuevos = [
      { id: 2, titulo: 'Jane Eyre' },
    ]

    const consultaNueva = jest.fn()
      .mockResolvedValue(datosNuevos)

    const { result, rerender } = renderHook(
      ({ clave, consulta }) =>
        useConsulta(clave, consulta, opciones),
      {
        initialProps: {
          clave: 'consulta-antigua',
          consulta: consultaAntigua,
        },
      },
    )

    await waitFor(() => {
      expect(consultaAntigua).toHaveBeenCalledTimes(1)
    })

    rerender({
      clave: 'consulta-nueva',
      consulta: consultaNueva,
    })

    await waitFor(() => {
      expect(result.current.datos).toEqual(datosNuevos)
    })

    await act(async () => {
      resolverConsultaAntigua([
        { id: 1, titulo: 'El hobbit' },
      ])
    })

    expect(result.current.datos).toEqual(datosNuevos)
  })

  test('permite desmontar el hook con una consulta pendiente', async () => {
    let resolverConsulta

    const consulta = jest.fn(() =>
      new Promise((resolve) => {
        resolverConsulta = resolve
      }),
    )

    const { unmount } = renderHook(() =>
      useConsulta('libros', consulta, opciones),
    )

    await waitFor(() => {
      expect(consulta).toHaveBeenCalledTimes(1)
    })

    unmount()

    const datos = [
      { id: 1, titulo: 'El hobbit' },
    ]

    await act(async () => {
      resolverConsulta(datos)
    })

    expect(cache.obtener('libros')).toEqual(datos)
  })
})
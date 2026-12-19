import {
  describe,
  test,
  expect,
  jest,
} from '@jest/globals'

import {
  renderHook,
  waitFor,
  act,
} from '@testing-library/react'

import { useConsulta } from '../../hooks/useConsulta'
import { crearCacheConsultas } from '../../utils/cacheConsultas'
import { crearGestorPeticiones } from '../../utils/peticionesPendientes'

function crearEntorno(duracion = 60000, reloj = Date.now) {
  return {
    cache: crearCacheConsultas(duracion, reloj),
    gestor: crearGestorPeticiones(),
  }
}

describe('Integración de caché y deduplicación', () => {
  test('almacena los resultados de una consulta exitosa', async () => {
    const entorno = crearEntorno()
    const datos = [{ id: 1, titulo: 'El hobbit' }]
    const consulta = jest.fn().mockResolvedValue(datos)

    const { result } = renderHook(() =>
      useConsulta('libros', consulta, entorno),
    )

    await waitFor(() => {
      expect(result.current.datos).toEqual(datos)
    })

    expect(entorno.cache.obtener('libros')).toEqual(datos)
    expect(consulta).toHaveBeenCalledTimes(1)
  })

  test('reutiliza los datos almacenados en caché', async () => {
    const entorno = crearEntorno()
    const datos = [{ id: 1 }]
    const consulta = jest.fn().mockResolvedValue(datos)

    const primera = renderHook(() =>
      useConsulta('libros', consulta, entorno),
    )

    await waitFor(() => {
      expect(primera.result.current.datos).toEqual(datos)
    })

    primera.unmount()

    const segunda = renderHook(() =>
      useConsulta('libros', consulta, entorno),
    )

    await waitFor(() => {
      expect(segunda.result.current.datos).toEqual(datos)
    })

    expect(consulta).toHaveBeenCalledTimes(1)
  })

  test('comparte las peticiones simultáneas con la misma clave', async () => {
    const entorno = crearEntorno()
    const datos = [{ id: 1 }]

    let resolver

    const consulta = jest.fn(() =>
      new Promise((resolve) => {
        resolver = resolve
      }),
    )

    const primera = renderHook(() =>
      useConsulta('libros', consulta, entorno),
    )

    const segunda = renderHook(() =>
      useConsulta('libros', consulta, entorno),
    )

    await waitFor(() => {
      expect(consulta).toHaveBeenCalledTimes(1)
    })

    await act(async () => {
      resolver(datos)
    })

    await waitFor(() => {
      expect(primera.result.current.datos).toEqual(datos)
      expect(segunda.result.current.datos).toEqual(datos)
    })

    expect(consulta).toHaveBeenCalledTimes(1)
  })

  test('realiza consultas independientes para claves diferentes', async () => {
    const entorno = crearEntorno()

    const consultaFantasia = jest.fn().mockResolvedValue([
      { id: 1, genero: 'Fantasía' },
    ])

    const consultaRomance = jest.fn().mockResolvedValue([
      { id: 7, genero: 'Romance' },
    ])

    const fantasia = renderHook(() =>
      useConsulta(
        'libros:Fantasia',
        consultaFantasia,
        entorno,
      ),
    )

    const romance = renderHook(() =>
      useConsulta(
        'libros:Romance',
        consultaRomance,
        entorno,
      ),
    )

    await waitFor(() => {
      expect(fantasia.result.current.cargando).toBe(false)
      expect(romance.result.current.cargando).toBe(false)
    })

    expect(fantasia.result.current.datos).toEqual([
      { id: 1, genero: 'Fantasía' },
    ])

    expect(romance.result.current.datos).toEqual([
      { id: 7, genero: 'Romance' },
    ])

    expect(consultaFantasia).toHaveBeenCalledTimes(1)
    expect(consultaRomance).toHaveBeenCalledTimes(1)
  })

  test('realiza una nueva consulta cuando expira la caché', async () => {
    let tiempo = 0

    const entorno = crearEntorno(
      1000,
      () => tiempo,
    )

    const consulta = jest.fn()
      .mockResolvedValueOnce(['Datos iniciales'])
      .mockResolvedValueOnce(['Datos actualizados'])

    const primera = renderHook(() =>
      useConsulta('libros', consulta, entorno),
    )

    await waitFor(() => {
      expect(primera.result.current.datos).toEqual([
        'Datos iniciales',
      ])
    })

    primera.unmount()

    tiempo = 1001

    const segunda = renderHook(() =>
      useConsulta('libros', consulta, entorno),
    )

    await waitFor(() => {
      expect(segunda.result.current.datos).toEqual([
        'Datos actualizados',
      ])
    })

    expect(consulta).toHaveBeenCalledTimes(2)
  })

  test('invalida la caché al reintentar una consulta', async () => {
    const entorno = crearEntorno()

    const consulta = jest.fn()
      .mockResolvedValueOnce(['Datos iniciales'])
      .mockResolvedValueOnce(['Datos actualizados'])

    const { result } = renderHook(() =>
      useConsulta('libros', consulta, entorno),
    )

    await waitFor(() => {
      expect(result.current.datos).toEqual([
        'Datos iniciales',
      ])
    })

    act(() => {
      result.current.reintentar()
    })

    await waitFor(() => {
      expect(result.current.datos).toEqual([
        'Datos actualizados',
      ])
    })

    expect(consulta).toHaveBeenCalledTimes(2)

    expect(entorno.cache.obtener('libros')).toEqual([
      'Datos actualizados',
    ])
  })

  test('no almacena en caché las consultas fallidas', async () => {
    const entorno = crearEntorno()

    const consulta = jest.fn().mockRejectedValue(
      new Error('Error de conexión'),
    )

    const { result } = renderHook(() =>
      useConsulta('libros', consulta, entorno),
    )

    await waitFor(() => {
      expect(result.current.error?.message).toBe(
        'Error de conexión',
      )
    })

    expect(
      entorno.cache.obtener('libros'),
    ).toBeUndefined()
  })

  test('permite recuperar una consulta fallida y guardar sus datos', async () => {
    const entorno = crearEntorno()

    const consulta = jest.fn()
      .mockRejectedValueOnce(new Error('Error temporal'))
      .mockResolvedValueOnce([{ id: 1 }])

    const { result } = renderHook(() =>
      useConsulta('libros', consulta, entorno),
    )

    await waitFor(() => {
      expect(result.current.error?.message).toBe(
        'Error temporal',
      )
    })

    act(() => {
      result.current.reintentar()
    })

    await waitFor(() => {
      expect(result.current.datos).toEqual([{ id: 1 }])
      expect(result.current.error).toBeNull()
    })

    expect(consulta).toHaveBeenCalledTimes(2)

    expect(entorno.cache.obtener('libros')).toEqual([
      { id: 1 },
    ])
  })

  test('comparte los errores de una petición simultánea', async () => {
    const entorno = crearEntorno()
    const error = new Error('Servidor no disponible')

    const consulta = jest.fn().mockRejectedValue(error)

    const primera = renderHook(() =>
      useConsulta('libros', consulta, entorno),
    )

    const segunda = renderHook(() =>
      useConsulta('libros', consulta, entorno),
    )

    await waitFor(() => {
      expect(primera.result.current.error).toBe(error)
      expect(segunda.result.current.error).toBe(error)
    })

    expect(consulta).toHaveBeenCalledTimes(1)

    expect(
      entorno.cache.obtener('libros'),
    ).toBeUndefined()
  })
})
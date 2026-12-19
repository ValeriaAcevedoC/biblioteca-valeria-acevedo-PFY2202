import { describe, test, expect, jest, beforeEach } from '@jest/globals'

import { ejecutarConsulta } from '../../utils/ejecutarConsulta'
import { crearCacheConsultas } from '../../utils/cacheConsultas'
import { crearGestorPeticiones } from '../../utils/peticionesPendientes'

describe('Ejecución de consultas', () => {
  let cache
  let gestor
  let consulta

  beforeEach(() => {
    cache = crearCacheConsultas()
    gestor = crearGestorPeticiones()
    consulta = jest.fn().mockResolvedValue(['El hobbit'])
  })

  function ejecutar() {
    return ejecutarConsulta({
      clave: 'libros',
      consulta,
      cache,
      gestor,
    })
  }

  test('recupera los datos guardados sin ejecutar otra consulta', async () => {
    cache.guardar('libros', ['El principito'])

    const resultado = await ejecutar()

    expect(resultado).toEqual(['El principito'])
    expect(consulta).not.toHaveBeenCalled()
  })

  test('ejecuta la consulta cuando no existen datos en caché', async () => {
    const resultado = await ejecutar()

    expect(resultado).toEqual(['El hobbit'])
    expect(consulta).toHaveBeenCalledTimes(1)
  })

  test('guarda los resultados exitosos en la caché', async () => {
    await ejecutar()

    expect(cache.obtener('libros')).toEqual(['El hobbit'])

    await ejecutar()

    expect(consulta).toHaveBeenCalledTimes(1)
  })

  test('deduplica las consultas simultáneas', async () => {
    const resultados = await Promise.all([
      ejecutar(),
      ejecutar(),
      ejecutar(),
    ])

    expect(resultados).toEqual([
      ['El hobbit'],
      ['El hobbit'],
      ['El hobbit'],
    ])

    expect(consulta).toHaveBeenCalledTimes(1)
  })

  test('propaga los errores sin almacenar resultados fallidos', async () => {
    consulta.mockRejectedValueOnce(
      new Error('Error del servidor'),
    )

    await expect(ejecutar()).rejects.toThrow(
      'Error del servidor',
    )

    expect(cache.obtener('libros')).toBeUndefined()

    await expect(ejecutar()).resolves.toEqual(['El hobbit'])

    expect(consulta).toHaveBeenCalledTimes(2)
  })
})
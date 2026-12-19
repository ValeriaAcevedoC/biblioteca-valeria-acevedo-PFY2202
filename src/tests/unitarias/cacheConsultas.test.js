import { describe, test, expect, beforeEach } from '@jest/globals'
import { crearCacheConsultas } from '../../utils/cacheConsultas'

describe('Caché de consultas', () => {
  let cache
  let tiempo

  beforeEach(() => {
    tiempo = 1000
    cache = crearCacheConsultas(60000, () => tiempo)
  })

  test('retorna undefined cuando la clave no existe', () => {
    expect(cache.obtener('libros')).toBeUndefined()
  })

  test('guarda y recupera los datos correctamente', () => {
    const datos = [{ id: 1, titulo: 'El hobbit' }]

    cache.guardar('libros', datos)

    expect(cache.obtener('libros')).toEqual(datos)
  })

  test('conserva los datos antes de su expiración', () => {
    cache.guardar('libros', ['El hobbit'])

    tiempo += 59999

    expect(cache.obtener('libros')).toEqual(['El hobbit'])
  })

  test('elimina los datos cuando expira la caché', () => {
    cache.guardar('libros', ['El hobbit'])

    tiempo += 60000

    expect(cache.obtener('libros')).toBeUndefined()
    expect(cache.obtener('libros')).toBeUndefined()
  })

  test('permite invalidar una clave específica', () => {
    cache.guardar('libros', ['El hobbit'])
    cache.guardar('usuarios', ['Camila'])

    cache.invalidar('libros')

    expect(cache.obtener('libros')).toBeUndefined()
    expect(cache.obtener('usuarios')).toEqual(['Camila'])
  })

  test('permite limpiar todos los registros', () => {
    cache.guardar('libros', ['El hobbit'])
    cache.guardar('usuarios', ['Camila'])

    cache.limpiar()

    expect(cache.obtener('libros')).toBeUndefined()
    expect(cache.obtener('usuarios')).toBeUndefined()
  })

  test('actualiza los datos de una clave existente', () => {
    cache.guardar('libros', ['El hobbit'])
    cache.guardar('libros', ['El principito'])

    expect(cache.obtener('libros')).toEqual(['El principito'])
  })

  test('mantiene aisladas distintas instancias de caché', () => {
    const otraCache = crearCacheConsultas()

    cache.guardar('libros', ['El hobbit'])

    expect(otraCache.obtener('libros')).toBeUndefined()
  })
})
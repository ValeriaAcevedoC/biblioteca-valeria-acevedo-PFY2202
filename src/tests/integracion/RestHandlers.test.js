import { describe, test, expect } from '@jest/globals'

import '../mocks/setupIntegracion'

import { generos } from '../../mocks/data/generos'
import { libros } from '../../mocks/data/libros'
import { obtenerEstadisticas } from '../../mocks/data/consultasEstadisticas'

const BASE_URL = 'http://localhost/api'

describe('Manejadores REST de MSW', () => {
  test('responde correctamente al consultar géneros', async () => {
    const respuesta = await fetch(`${BASE_URL}/generos`)

    expect(respuesta.status).toBe(200)
    expect(respuesta.ok).toBe(true)

    const datos = await respuesta.json()

    expect(datos).toEqual(generos)
  })

  test('devuelve todos los géneros registrados', async () => {
    const respuesta = await fetch(`${BASE_URL}/generos`)
    const datos = await respuesta.json()

    expect(Array.isArray(datos)).toBe(true)
    expect(datos).toHaveLength(generos.length)
  })

  test('devuelve todos los libros sin aplicar filtros', async () => {
    const respuesta = await fetch(`${BASE_URL}/libros`)
    const datos = await respuesta.json()

    expect(respuesta.status).toBe(200)
    expect(datos).toHaveLength(24)
  })

  test('devuelve todos los libros con el filtro Todos', async () => {
    const respuesta = await fetch(
      `${BASE_URL}/libros?genero=Todos`,
    )

    const datos = await respuesta.json()

    expect(respuesta.status).toBe(200)
    expect(datos).toHaveLength(libros.length)
  })

  test('filtra correctamente los libros por género', async () => {
    const generoId = libros[0].generoId

    const respuesta = await fetch(
      `${BASE_URL}/libros?genero=${encodeURIComponent(generoId)}`,
    )

    const datos = await respuesta.json()

    const esperados = libros.filter(
      (libro) => libro.generoId === generoId,
    )

    expect(respuesta.status).toBe(200)
    expect(datos).toHaveLength(esperados.length)

    expect(
      datos.every((libro) => libro.generoId === generoId),
    ).toBe(true)
  })

  test('devuelve una lista vacía para un género inexistente', async () => {
    const respuesta = await fetch(
      `${BASE_URL}/libros?genero=inexistente`,
    )

    const datos = await respuesta.json()

    expect(respuesta.status).toBe(200)
    expect(datos).toEqual([])
  })

  test('devuelve el detalle de un libro existente', async () => {
    const respuesta = await fetch(`${BASE_URL}/libros/1`)
    const datos = await respuesta.json()

    expect(respuesta.status).toBe(200)

    expect(datos).toEqual(
      expect.objectContaining({
        id: 1,
        titulo: 'El hobbit',
        autor: 'J. R. R. Tolkien',
      }),
    )
  })

  test('devuelve la disponibilidad de ejemplares', async () => {
    const respuesta = await fetch(`${BASE_URL}/libros/1`)
    const datos = await respuesta.json()

    expect(datos.copiasDisponibles).toBe(3)
  })

  test('devuelve un error 404 para un libro inexistente', async () => {
    const respuesta = await fetch(`${BASE_URL}/libros/999`)
    const datos = await respuesta.json()

    expect(respuesta.status).toBe(404)
    expect(respuesta.ok).toBe(false)

    expect(datos).toEqual({
      mensaje: 'Libro no encontrado',
    })
  })

  test('maneja identificadores de libros inválidos', async () => {
    const respuesta = await fetch(
      `${BASE_URL}/libros/inexistente`,
    )

    expect(respuesta.status).toBe(404)
  })

  test('devuelve las estadísticas de la biblioteca', async () => {
    const respuesta = await fetch(`${BASE_URL}/estadisticas`)
    const datos = await respuesta.json()

    expect(respuesta.status).toBe(200)
    expect(datos).toEqual(obtenerEstadisticas())
  })

  test('entrega respuestas en formato JSON', async () => {
    const respuesta = await fetch(`${BASE_URL}/libros`)

    expect(
      respuesta.headers.get('content-type'),
    ).toContain('application/json')
  })
})
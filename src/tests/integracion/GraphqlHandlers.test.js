import { describe, test, expect } from '@jest/globals'

import '../mocks/setupIntegracion'

import {
  OBTENER_USUARIOS,
  OBTENER_USUARIO,
} from '../../services/consultasGraphql'

async function ejecutarGraphql(query, variables = {}) {
  const respuesta = await fetch(
    'http://localhost/api/graphql',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query,
        variables,
      }),
    },
  )

  const datos = await respuesta.json()

  return {
    respuesta,
    datos,
  }
}

describe('Manejadores GraphQL de MSW', () => {
  test('responde correctamente a ObtenerUsuarios', async () => {
    const { respuesta, datos } = await ejecutarGraphql(
      OBTENER_USUARIOS,
    )

    expect(respuesta.status).toBe(200)
    expect(datos.data.usuarios).toBeDefined()
    expect(datos.errors).toBeUndefined()
  })

  test('devuelve los ocho usuarios registrados', async () => {
    const { datos } = await ejecutarGraphql(
      OBTENER_USUARIOS,
    )

    expect(datos.data.usuarios).toHaveLength(8)
  })

  test('devuelve los datos personales de los usuarios', async () => {
    const { datos } = await ejecutarGraphql(
      OBTENER_USUARIOS,
    )

    expect(datos.data.usuarios).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: 1,
          nombre: 'Camila González',
          correo: 'camila@example.com',
        }),
      ]),
    )
  })

  test('devuelve el resumen de préstamos de cada usuario', async () => {
    const { datos } = await ejecutarGraphql(
      OBTENER_USUARIOS,
    )

    const camila = datos.data.usuarios.find(
      (usuario) => usuario.id === 1,
    )

    expect(camila.prestamosActivos).toBe(2)
    expect(camila.prestamosDevueltos).toBe(1)
  })

  test('responde correctamente a ObtenerUsuario', async () => {
    const { respuesta, datos } = await ejecutarGraphql(
      OBTENER_USUARIO,
      { id: '1' },
    )

    expect(respuesta.status).toBe(200)
    expect(datos.errors).toBeUndefined()
    expect(datos.data.usuario.nombre).toBe(
      'Camila González',
    )
  })

  test('devuelve el historial completo de préstamos', async () => {
    const { datos } = await ejecutarGraphql(
      OBTENER_USUARIO,
      { id: '1' },
    )

    expect(
      datos.data.usuario.prestamos,
    ).toHaveLength(3)
  })

  test('devuelve los préstamos activos del usuario', async () => {
    const { datos } = await ejecutarGraphql(
      OBTENER_USUARIO,
      { id: '1' },
    )

    const activos = datos.data.usuario.prestamos.filter(
      (prestamo) => prestamo.estado === 'activo',
    )

    expect(activos).toHaveLength(2)
  })

  test('devuelve los préstamos devueltos del usuario', async () => {
    const { datos } = await ejecutarGraphql(
      OBTENER_USUARIO,
      { id: '1' },
    )

    const devueltos = datos.data.usuario.prestamos.filter(
      (prestamo) => prestamo.estado === 'devuelto',
    )

    expect(devueltos).toHaveLength(1)
  })

  test('incluye la información de los libros prestados', async () => {
    const { datos } = await ejecutarGraphql(
      OBTENER_USUARIO,
      { id: '1' },
    )

    expect(datos.data.usuario.prestamos).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          libro: expect.objectContaining({
            id: 1,
            titulo: 'El hobbit',
          }),
        }),
      ]),
    )
  })

  test('devuelve un historial vacío para usuarios sin préstamos', async () => {
    const { datos } = await ejecutarGraphql(
      OBTENER_USUARIO,
      { id: '8' },
    )

    const usuario = datos.data.usuario

    expect(usuario.nombre).toBe('Vicente Muñoz')
    expect(usuario.prestamos).toEqual([])
    expect(usuario.prestamosActivos).toBe(0)
    expect(usuario.prestamosDevueltos).toBe(0)
  })

  test('devuelve un error GraphQL para usuarios inexistentes', async () => {
    const { respuesta, datos } = await ejecutarGraphql(
      OBTENER_USUARIO,
      { id: '999' },
    )

    expect(respuesta.status).toBe(200)
    expect(datos.data.usuario).toBeNull()

    expect(datos.errors).toEqual([
      {
        message: 'Usuario no encontrado',
        extensions: {
          code: 'NOT_FOUND',
        },
      },
    ])
  })

  test('maneja identificadores de usuarios inválidos', async () => {
    const { datos } = await ejecutarGraphql(
      OBTENER_USUARIO,
      { id: 'inexistente' },
    )

    expect(datos.data.usuario).toBeNull()

    expect(
      datos.errors[0].extensions.code,
    ).toBe('NOT_FOUND')
  })
})
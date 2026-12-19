import {
  describe,
  test,
  expect,
  jest,
  beforeEach,
  afterEach,
} from '@jest/globals'

import {
  consultarUsuarios,
  consultarUsuario,
} from '../../../services/usuariosService'

import {
  OBTENER_USUARIOS,
  OBTENER_USUARIO,
} from '../../../services/consultasGraphql'

describe('Servicio GraphQL de usuarios', () => {
  let fetchMock

  beforeEach(() => {
    fetchMock = jest.spyOn(globalThis, 'fetch')
  })

  afterEach(() => {
    jest.restoreAllMocks()
  })

  function simularRespuesta(datos) {
    fetchMock.mockResolvedValue({
      ok: true,
      status: 200,
      json: jest.fn().mockResolvedValue(datos),
    })
  }

  test('consulta correctamente el listado de usuarios', async () => {
    const usuarios = [
      {
        id: '1',
        nombre: 'Camila González',
        prestamosActivos: 2,
      },
    ]

    simularRespuesta({
      data: { usuarios },
    })

    await expect(
      consultarUsuarios(),
    ).resolves.toEqual(usuarios)
  })

  test('utiliza la consulta GraphQL de usuarios', async () => {
    simularRespuesta({
      data: { usuarios: [] },
    })

    await consultarUsuarios()

    const body = JSON.parse(fetchMock.mock.calls[0][1].body)

    expect(body.query).toBe(OBTENER_USUARIOS)
    expect(body.variables).toEqual({})
  })

  test('permite recibir un listado vacío', async () => {
    simularRespuesta({
      data: { usuarios: [] },
    })

    await expect(
      consultarUsuarios(),
    ).resolves.toEqual([])
  })

  test('consulta el detalle y préstamos de un usuario', async () => {
    const usuario = {
      id: '1',
      nombre: 'Camila González',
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

    simularRespuesta({
      data: { usuario },
    })

    await expect(
      consultarUsuario(1),
    ).resolves.toEqual(usuario)
  })

  test('convierte el identificador numérico a texto', async () => {
    simularRespuesta({
      data: { usuario: {} },
    })

    await consultarUsuario(1)

    const body = JSON.parse(fetchMock.mock.calls[0][1].body)

    expect(body.query).toBe(OBTENER_USUARIO)
    expect(body.variables).toEqual({
      id: '1',
    })
  })

  test('maneja un usuario inexistente', async () => {
    simularRespuesta({
      errors: [
        {
          message: 'Usuario no encontrado',
          extensions: {
            code: 'NOT_FOUND',
          },
        },
      ],
    })

    await expect(
      consultarUsuario(999),
    ).rejects.toMatchObject({
      codigo: 'NOT_FOUND',
    })
  })

  test('propaga los errores al consultar usuarios', async () => {
    fetchMock.mockRejectedValue(
      new TypeError('Failed to fetch'),
    )

    await expect(
      consultarUsuarios(),
    ).rejects.toMatchObject({
      codigo: 'NETWORK_ERROR',
    })
  })

  test('permite enviar opciones adicionales', async () => {
    simularRespuesta({
      data: { usuarios: [] },
    })

    await consultarUsuarios({
      credentials: 'same-origin',
    })

    expect(fetchMock).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({
        credentials: 'same-origin',
      }),
    )
  })
})
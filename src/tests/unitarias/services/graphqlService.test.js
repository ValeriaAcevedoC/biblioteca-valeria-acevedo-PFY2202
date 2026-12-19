import {
  describe,
  test,
  expect,
  jest,
  beforeEach,
  afterEach,
} from '@jest/globals'

import { consultarGraphql } from '../../../services/graphqlService'
import { ErrorApi } from '../../../services/http/ErrorApi'

describe('Servicio GraphQL', () => {
  let fetchMock

  const query = `
    query ObtenerUsuarios {
      usuarios {
        id
        nombre
      }
    }
  `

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

  test('retorna los datos de una consulta exitosa', async () => {
    const datos = {
      usuarios: [
        { id: '1', nombre: 'Camila' },
      ],
    }

    simularRespuesta({ data: datos })

    await expect(
      consultarGraphql(query),
    ).resolves.toEqual(datos)
  })

  test('envía la consulta mediante POST', async () => {
    simularRespuesta({ data: {} })

    await consultarGraphql(query)

    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('/api/graphql'),
      expect.objectContaining({
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      }),
    )
  })

  test('utiliza variables vacías por defecto', async () => {
    simularRespuesta({ data: {} })

    await consultarGraphql(query)

    const opciones = fetchMock.mock.calls[0][1]
    const body = JSON.parse(opciones.body)

    expect(body.query).toBe(query)
    expect(body.variables).toEqual({})
  })

  test('envía correctamente las variables GraphQL', async () => {
    simularRespuesta({ data: {} })

    await consultarGraphql(query, { id: '1' })

    const opciones = fetchMock.mock.calls[0][1]
    const body = JSON.parse(opciones.body)

    expect(body.variables).toEqual({ id: '1' })
  })

  test('genera un ErrorApi ante errores GraphQL', async () => {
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
      consultarGraphql(query),
    ).rejects.toBeInstanceOf(ErrorApi)
  })

  test('conserva el mensaje y código del error GraphQL', async () => {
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
      consultarGraphql(query),
    ).rejects.toMatchObject({
      codigo: 'NOT_FOUND',
      message: 'Usuario no encontrado',
    })
  })

  test('utiliza un código predeterminado cuando no existe', async () => {
    simularRespuesta({
      errors: [
        { message: 'Error de consulta' },
      ],
    })

    await expect(
      consultarGraphql(query),
    ).rejects.toMatchObject({
      codigo: 'GRAPHQL_ERROR',
      message: 'Error de consulta',
    })
  })

  test('utiliza un mensaje predeterminado cuando no existe', async () => {
    simularRespuesta({
      errors: [{}],
    })

    await expect(
      consultarGraphql(query),
    ).rejects.toMatchObject({
      codigo: 'GRAPHQL_ERROR',
      message: 'No fue posible completar la consulta.',
    })
  })

  test('maneja una respuesta sin datos', async () => {
    simularRespuesta({})

    await expect(
      consultarGraphql(query),
    ).rejects.toMatchObject({
      codigo: 'GRAPHQL_ERROR',
      message: 'El servidor no entregó los datos solicitados.',
    })
  })

  test('acepta una respuesta con una lista de errores vacía', async () => {
    simularRespuesta({
      errors: [],
      data: {
        usuarios: [],
      },
    })

    await expect(
      consultarGraphql(query),
    ).resolves.toEqual({
      usuarios: [],
    })
  })

  test('propaga los errores de conexión', async () => {
    fetchMock.mockRejectedValue(
      new TypeError('Failed to fetch'),
    )

    await expect(
      consultarGraphql(query),
    ).rejects.toMatchObject({
      codigo: 'NETWORK_ERROR',
    })
  })
})
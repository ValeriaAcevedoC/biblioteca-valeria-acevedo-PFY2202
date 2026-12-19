import {
  describe,
  test,
  expect,
  jest,
  beforeEach,
  afterEach,
} from '@jest/globals'

import { solicitarJson } from '../../../services/http/solicitarJson'

describe('Solicitudes HTTP con solicitarJson', () => {
  let fetchMock

  beforeEach(() => {
    fetchMock = jest.spyOn(globalThis, 'fetch')
  })

  afterEach(() => {
    jest.restoreAllMocks()
    jest.useRealTimers()
  })

  function simularRespuesta(datos, estado = 200) {
    fetchMock.mockResolvedValue({
      ok: estado >= 200 && estado < 300,
      status: estado,
      json: jest.fn().mockResolvedValue(datos),
    })
  }

  function simularPeticionCancelable() {
    fetchMock.mockImplementation((url, opciones) => {
      return new Promise((resolve, reject) => {
        const cancelar = () => {
          reject(
            new DOMException(
              'Petición cancelada',
              'AbortError',
            ),
          )
        }

        if (opciones.signal.aborted) {
          cancelar()
          return
        }

        opciones.signal.addEventListener(
          'abort',
          cancelar,
          { once: true },
        )
      })
    })
  }

  test('obtiene correctamente una respuesta JSON', async () => {
    const datos = [
      { id: 1, titulo: 'El hobbit' },
    ]

    simularRespuesta(datos)

    await expect(
      solicitarJson('/api/libros'),
    ).resolves.toEqual(datos)
  })

  test('envía correctamente los parámetros de consulta', async () => {
    simularRespuesta([])

    await solicitarJson('/api/libros', {
      parametros: {
        genero: 'Fantasía',
      },
    })

    const [direccion] = fetchMock.mock.calls[0]
    const url = new URL(direccion)

    expect(url.pathname).toBe('/api/libros')
    expect(url.searchParams.get('genero')).toBe('Fantasía')
  })

  test('permite realizar solicitudes POST con JSON', async () => {
    simularRespuesta({ data: {} })

    const body = JSON.stringify({
      query: 'query ObtenerUsuarios { usuarios { id } }',
    })

    await solicitarJson('/api/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body,
    })

    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('/api/graphql'),
      expect.objectContaining({
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body,
      }),
    )
  })

  test('maneja correctamente el error HTTP 404', async () => {
    simularRespuesta({}, 404)

    await expect(
      solicitarJson('/api/libros/999'),
    ).rejects.toMatchObject({
      codigo: 'NOT_FOUND',
      estado: 404,
    })
  })

  test('maneja correctamente el error HTTP 500', async () => {
    simularRespuesta({}, 500)

    await expect(
      solicitarJson('/api/libros'),
    ).rejects.toMatchObject({
      codigo: 'SERVER_ERROR',
      estado: 500,
    })
  })

  test('maneja otros errores HTTP', async () => {
    simularRespuesta({}, 403)

    await expect(
      solicitarJson('/api/libros'),
    ).rejects.toMatchObject({
      codigo: 'HTTP_ERROR',
      estado: 403,
    })
  })

  test('maneja los errores de conexión', async () => {
    fetchMock.mockRejectedValue(
      new TypeError('Failed to fetch'),
    )

    await expect(
      solicitarJson('/api/libros'),
    ).rejects.toMatchObject({
      codigo: 'NETWORK_ERROR',
    })
  })

  test('maneja las respuestas JSON inválidas', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      status: 200,
      json: jest.fn().mockRejectedValue(
        new SyntaxError('JSON inválido'),
      ),
    })

    await expect(
      solicitarJson('/api/libros'),
    ).rejects.toMatchObject({
      codigo: 'INVALID_JSON',
    })
  })

  test('maneja el timeout de una petición', async () => {
    jest.useFakeTimers()
    simularPeticionCancelable()

    const peticion = solicitarJson('/api/libros', {
      timeout: 1000,
    })

    const comprobacion = expect(
      peticion,
    ).rejects.toMatchObject({
      codigo: 'TIMEOUT',
    })

    jest.advanceTimersByTime(1000)

    await comprobacion
  })

  test('permite cancelar una petición externamente', async () => {
    simularPeticionCancelable()

    const controller = new AbortController()

    const peticion = solicitarJson('/api/libros', {
      signal: controller.signal,
    })

    const comprobacion = expect(
      peticion,
    ).rejects.toMatchObject({
      name: 'AbortError',
    })

    controller.abort()

    await comprobacion
  })

  test('limpia el temporizador después de una respuesta exitosa', async () => {
    jest.useFakeTimers()
    simularRespuesta([])

    await solicitarJson('/api/libros')

    expect(jest.getTimerCount()).toBe(0)
  })

  test('limpia el temporizador después de un error', async () => {
    jest.useFakeTimers()

    fetchMock.mockRejectedValue(
      new TypeError('Error de conexión'),
    )

    await expect(
      solicitarJson('/api/libros'),
    ).rejects.toMatchObject({
      codigo: 'NETWORK_ERROR',
    })

    expect(jest.getTimerCount()).toBe(0)
  })
})
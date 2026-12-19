import {
  describe,
  test,
  expect,
  jest,
  beforeEach,
  afterEach,
} from '@jest/globals'

import {
  consultarGeneros,
  consultarLibros,
  consultarLibro,
} from '../../../services/librosService'

describe('Servicio REST de libros', () => {
  let fetchMock

  beforeEach(() => {
    fetchMock = jest.spyOn(globalThis, 'fetch')
  })

  afterEach(() => {
    jest.restoreAllMocks()
  })

  function simularRespuesta(datos, estado = 200) {
    fetchMock.mockResolvedValue({
      ok: estado >= 200 && estado < 300,
      status: estado,
      json: jest.fn().mockResolvedValue(datos),
    })
  }

  test('consulta correctamente los géneros literarios', async () => {
    const generos = [
      { id: 1, nombre: 'Fantasía' },
      { id: 2, nombre: 'Romance' },
    ]

    simularRespuesta(generos)

    await expect(consultarGeneros()).resolves.toEqual(generos)

    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('/api/generos'),
      expect.any(Object),
    )
  })

  test('consulta todos los libros por defecto', async () => {
    const libros = [
      { id: 1, titulo: 'El hobbit' },
    ]

    simularRespuesta(libros)

    await expect(consultarLibros()).resolves.toEqual(libros)

    const url = new URL(fetchMock.mock.calls[0][0])

    expect(url.pathname).toBe('/api/libros')
    expect(url.searchParams.get('genero')).toBe('Todos')
  })

  test.each([
    'Fantasía',
    'Romance',
    'Misterio',
    'Ciencia ficción',
  ])('consulta libros del género %s', async (genero) => {
    simularRespuesta([])

    await consultarLibros(genero)

    const url = new URL(fetchMock.mock.calls[0][0])

    expect(url.searchParams.get('genero')).toBe(genero)
  })

  test('permite recibir una lista vacía de libros', async () => {
    simularRespuesta([])

    await expect(consultarLibros()).resolves.toEqual([])
  })

  test('consulta el detalle de un libro por su identificador', async () => {
    const libro = {
      id: 1,
      titulo: 'El hobbit',
      autor: 'J. R. R. Tolkien',
    }

    simularRespuesta(libro)

    await expect(consultarLibro(1)).resolves.toEqual(libro)

    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('/api/libros/1'),
      expect.any(Object),
    )
  })

  test('maneja un libro inexistente', async () => {
    simularRespuesta({}, 404)

    await expect(consultarLibro(999)).rejects.toMatchObject({
      codigo: 'NOT_FOUND',
      estado: 404,
    })
  })

  test('propaga los errores del servidor', async () => {
    simularRespuesta({}, 500)

    await expect(consultarLibros()).rejects.toMatchObject({
      codigo: 'SERVER_ERROR',
      estado: 500,
    })
  })

  test('permite enviar opciones adicionales', async () => {
    simularRespuesta([])

    await consultarLibros('Fantasía', {
      headers: {
        Accept: 'application/json',
      },
    })

    expect(fetchMock).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({
        headers: {
          Accept: 'application/json',
        },
      }),
    )
  })
})
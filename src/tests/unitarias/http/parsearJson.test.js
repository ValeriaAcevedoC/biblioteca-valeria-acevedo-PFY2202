import { describe, test, expect, jest } from '@jest/globals'
import { parsearJson } from '../../../services/http/parsearJson'
import { ErrorApi } from '../../../services/http/ErrorApi'

describe('Interpretación de respuestas JSON', () => {
  test('interpreta correctamente una respuesta JSON válida', async () => {
    const datos = {
      id: 1,
      titulo: 'El hobbit',
    }

    const respuesta = {
      json: jest.fn().mockResolvedValue(datos),
    }

    await expect(parsearJson(respuesta)).resolves.toEqual(datos)

    expect(respuesta.json).toHaveBeenCalledTimes(1)
  })

  test('permite interpretar una lista vacía', async () => {
    const respuesta = {
      json: jest.fn().mockResolvedValue([]),
    }

    await expect(parsearJson(respuesta)).resolves.toEqual([])
  })

  test('genera un ErrorApi cuando el JSON es inválido', async () => {
    const respuesta = {
      json: jest.fn().mockRejectedValue(
        new SyntaxError('JSON incorrecto'),
      ),
    }

    await expect(parsearJson(respuesta)).rejects.toBeInstanceOf(
      ErrorApi,
    )
  })

  test('entrega un mensaje comprensible cuando el JSON es inválido', async () => {
    const respuesta = {
      json: jest.fn().mockRejectedValue(
        new SyntaxError('JSON incorrecto'),
      ),
    }

    await expect(parsearJson(respuesta)).rejects.toMatchObject({
      codigo: 'INVALID_JSON',
      message: 'El servidor entregó una respuesta inválida.',
    })
  })

  test('conserva el error original cuando se cancela la petición', async () => {
    const error = new DOMException(
      'Petición cancelada',
      'AbortError',
    )

    const respuesta = {
      json: jest.fn().mockRejectedValue(error),
    }

    await expect(parsearJson(respuesta)).rejects.toBe(error)
  })
})
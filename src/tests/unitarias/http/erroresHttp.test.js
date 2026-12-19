import { describe, test, expect } from '@jest/globals'
import { validarRespuesta } from '../../../services/http/erroresHttp'
import { ErrorApi } from '../../../services/http/ErrorApi'

describe('Validación de respuestas HTTP', () => {
  test('retorna una respuesta exitosa sin modificarla', () => {
    const respuesta = {
      ok: true,
      status: 200,
    }

    expect(validarRespuesta(respuesta)).toBe(respuesta)
  })

  test('genera un ErrorApi cuando la respuesta falla', () => {
    expect(() =>
      validarRespuesta({
        ok: false,
        status: 404,
      }),
    ).toThrow(ErrorApi)
  })

  test('maneja correctamente el error 404', () => {
    expect(() =>
      validarRespuesta({
        ok: false,
        status: 404,
      }),
    ).toThrow(
      expect.objectContaining({
        codigo: 'NOT_FOUND',
        estado: 404,
        message: 'No se encontró la información solicitada.',
      }),
    )
  })

  test.each([500, 502, 503])(
    'maneja correctamente el error de servidor %s',
    (estado) => {
      expect(() =>
        validarRespuesta({
          ok: false,
          status: estado,
        }),
      ).toThrow(
        expect.objectContaining({
          codigo: 'SERVER_ERROR',
          estado,
          message: 'El servidor presenta problemas. Intenta nuevamente.',
        }),
      )
    },
  )

  test.each([400, 401, 403, 429])(
    'maneja correctamente el error HTTP %s',
    (estado) => {
      expect(() =>
        validarRespuesta({
          ok: false,
          status: estado,
        }),
      ).toThrow(
        expect.objectContaining({
          codigo: 'HTTP_ERROR',
          estado,
          message: `No fue posible completar la solicitud (${estado}).`,
        }),
      )
    },
  )
})
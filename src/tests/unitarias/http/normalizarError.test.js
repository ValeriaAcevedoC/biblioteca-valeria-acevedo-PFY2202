import { describe, test, expect } from '@jest/globals'

import { normalizarError } from '../../../services/http/normalizarError'
import { ErrorApi } from '../../../services/http/ErrorApi'

describe('Normalización de errores', () => {
  const controlNormal = {
    esTimeout: () => false,
  }

  const controlTimeout = {
    esTimeout: () => true,
  }

  test('transforma un timeout en un ErrorApi', () => {
    const error = new Error('Tiempo agotado')

    const resultado = normalizarError(
      error,
      controlTimeout,
    )

    expect(resultado).toBeInstanceOf(ErrorApi)

    expect(resultado).toMatchObject({
      codigo: 'TIMEOUT',
      message: 'La solicitud tardó demasiado. Intenta nuevamente.',
    })
  })

  test('conserva los errores personalizados existentes', () => {
    const error = new ErrorApi(
      'Libro no encontrado',
      'NOT_FOUND',
      404,
    )

    expect(
      normalizarError(error, controlNormal),
    ).toBe(error)
  })

  test('conserva los errores de cancelación', () => {
    const error = new DOMException(
      'Petición cancelada',
      'AbortError',
    )

    expect(
      normalizarError(error, controlNormal),
    ).toBe(error)
  })

  test('transforma errores desconocidos en errores de red', () => {
    const error = new TypeError('Failed to fetch')

    const resultado = normalizarError(
      error,
      controlNormal,
    )

    expect(resultado).toBeInstanceOf(ErrorApi)

    expect(resultado).toMatchObject({
      codigo: 'NETWORK_ERROR',
      message: 'No fue posible conectar con el servidor.',
    })
  })

  test('prioriza el timeout sobre un error de cancelación', () => {
    const error = new DOMException(
      'Petición cancelada',
      'AbortError',
    )

    const resultado = normalizarError(
      error,
      controlTimeout,
    )

    expect(resultado.codigo).toBe('TIMEOUT')
  })
})
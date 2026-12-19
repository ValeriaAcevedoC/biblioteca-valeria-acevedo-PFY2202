import { describe, test, expect } from '@jest/globals'
import { ErrorApi } from '../../../services/http/ErrorApi'

describe('ErrorApi', () => {
  test('crea un error con mensaje, código y estado HTTP', () => {
    const error = new ErrorApi(
      'Información no encontrada',
      'NOT_FOUND',
      404,
    )

    expect(error.message).toBe('Información no encontrada')
    expect(error.codigo).toBe('NOT_FOUND')
    expect(error.estado).toBe(404)
    expect(error.name).toBe('ErrorApi')
  })

  test('utiliza null cuando no se proporciona estado HTTP', () => {
    const error = new ErrorApi(
      'Error de conexión',
      'NETWORK_ERROR',
    )

    expect(error.estado).toBeNull()
  })

  test('hereda correctamente de la clase Error', () => {
    const error = new ErrorApi('Error de prueba', 'TEST_ERROR')

    expect(error).toBeInstanceOf(Error)
    expect(error).toBeInstanceOf(ErrorApi)
  })
})
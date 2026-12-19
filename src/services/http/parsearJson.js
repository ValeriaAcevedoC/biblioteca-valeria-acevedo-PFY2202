import { ErrorApi } from './ErrorApi'

export async function parsearJson(respuesta) {
  try {
    return await respuesta.json()
  } catch (error) {
    if (error.name === 'AbortError') {
      throw error
    }

    throw new ErrorApi(
      'El servidor entregó una respuesta inválida.',
      'INVALID_JSON',
    )
  }
}
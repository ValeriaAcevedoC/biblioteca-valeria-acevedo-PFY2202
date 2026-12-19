import { ErrorApi } from './ErrorApi'

export function validarRespuesta(respuesta) {
  if (respuesta.ok) {
    return respuesta
  }

  if (respuesta.status === 404) {
    throw new ErrorApi(
      'No se encontró la información solicitada.',
      'NOT_FOUND',
      404,
    )
  }

  if (respuesta.status >= 500) {
    throw new ErrorApi(
      'El servidor presenta problemas. Intenta nuevamente.',
      'SERVER_ERROR',
      respuesta.status,
    )
  }

  throw new ErrorApi(
    `No fue posible completar la solicitud (${respuesta.status}).`,
    'HTTP_ERROR',
    respuesta.status,
  )
}
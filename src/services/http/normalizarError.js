import { ErrorApi } from './ErrorApi'

export function normalizarError(error, control) {
  if (control.esTimeout()) {
    return new ErrorApi(
      'La solicitud tardó demasiado. Intenta nuevamente.',
      'TIMEOUT',
    )
  }

  if (error instanceof ErrorApi) {
    return error
  }

  if (error.name === 'AbortError') {
    return error
  }

  return new ErrorApi(
    'No fue posible conectar con el servidor.',
    'NETWORK_ERROR',
  )
}
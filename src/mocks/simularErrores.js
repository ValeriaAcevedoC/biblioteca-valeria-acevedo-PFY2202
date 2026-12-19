import { HttpResponse } from 'msw'

export function simularError(clave) {
  if (
    !import.meta.env?.DEV ||
    typeof window === 'undefined'
  ) {
    return null
  }

  const almacenamiento = window.sessionStorage
  const identificador = `error:${clave}`
  const tipo = almacenamiento.getItem(identificador)

  if (!tipo) {
    return null
  }

  almacenamiento.removeItem(identificador)

  if (tipo === 'red') {
    return HttpResponse.error()
  }

  if (tipo === 'servidor') {
    return HttpResponse.json(
      { mensaje: 'Error interno del servidor' },
      { status: 500 },
    )
  }

  if (tipo === 'graphql') {
    return HttpResponse.json({
      errors: [
        {
          message: 'Error temporal de GraphQL',
          extensions: {
            code: 'GRAPHQL_ERROR',
          },
        },
      ],
    })
  }

  return null
}
import { solicitarJson } from './http/solicitarJson'
import { ErrorApi } from './http/ErrorApi'

export async function consultarGraphql(
  query,
  variables = {},
  opciones = {},
) {
  const respuesta = await solicitarJson('/api/graphql', {
    ...opciones,
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query,
      variables,
    }),
  })

  if (respuesta.errors?.length) {
    const error = respuesta.errors[0]

    throw new ErrorApi(
      error.message || 'No fue posible completar la consulta.',
      error.extensions?.code || 'GRAPHQL_ERROR',
    )
  }

  if (!respuesta.data) {
    throw new ErrorApi(
      'El servidor no entregó los datos solicitados.',
      'GRAPHQL_ERROR',
    )
  }

  return respuesta.data
}
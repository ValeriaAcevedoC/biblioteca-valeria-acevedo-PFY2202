import { graphql, HttpResponse, delay } from 'msw'
import {
  obtenerUsuarios,
  obtenerUsuarioPorId,
} from '../data/consultasUsuarios'
import { simularError } from '../simularErrores'

const bibliotecaGraphql = graphql.link('*/api/graphql')

export const graphqlHandlers = [
  bibliotecaGraphql.query('ObtenerUsuarios', async () => {
    await delay(500)

    const error = simularError('usuarios')

    if (error) {
      return error
    }

    return HttpResponse.json({
      data: {
        usuarios: obtenerUsuarios(),
      },
    })
  }),

  bibliotecaGraphql.query(
    'ObtenerUsuario',
    async ({ variables }) => {
      await delay(300)

      const error = simularError('detalleUsuario')

      if (error) {
        return error
      }

      const usuario = obtenerUsuarioPorId(variables.id)

      if (!usuario) {
        return HttpResponse.json({
          data: {
            usuario: null,
          },
          errors: [
            {
              message: 'Usuario no encontrado',
              extensions: {
                code: 'NOT_FOUND',
              },
            },
          ],
        })
      }

      return HttpResponse.json({
        data: {
          usuario,
        },
      })
    },
  ),
]
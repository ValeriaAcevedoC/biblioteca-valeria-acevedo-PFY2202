import { consultarGraphql } from './graphqlService'
import {
  OBTENER_USUARIOS,
  OBTENER_USUARIO,
} from './consultasGraphql'

export async function consultarUsuarios(opciones = {}) {
  const datos = await consultarGraphql(
    OBTENER_USUARIOS,
    {},
    opciones,
  )

  return datos.usuarios
}

export async function consultarUsuario(id, opciones = {}) {
  const datos = await consultarGraphql(
    OBTENER_USUARIO,
    { id: String(id) },
    opciones,
  )

  return datos.usuario
}
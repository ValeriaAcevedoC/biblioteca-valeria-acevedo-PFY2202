import { consultarUsuarios } from '../services/usuariosService'
import { useConsulta } from './useConsulta'

export function useUsuarios() {
  return useConsulta(
    'usuarios',
    consultarUsuarios,
  )
}
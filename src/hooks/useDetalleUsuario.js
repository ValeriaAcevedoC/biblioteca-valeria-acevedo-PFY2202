import { useCallback } from 'react'
import { consultarUsuario } from '../services/usuariosService'
import { useConsulta } from './useConsulta'

export function useDetalleUsuario(id) {
  const consulta = useCallback(
    () => consultarUsuario(id),
    [id],
  )

  return useConsulta(
    `usuario:${id}`,
    consulta,
  )
}
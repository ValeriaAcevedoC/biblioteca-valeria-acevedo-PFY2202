import { useCallback } from 'react'
import { consultarLibro } from '../services/librosService'
import { useConsulta } from './useConsulta'

export function useDetalleLibro(id) {
  const consulta = useCallback(
    () => consultarLibro(id),
    [id],
  )

  return useConsulta(
    `libro:${id}`,
    consulta,
  )
}
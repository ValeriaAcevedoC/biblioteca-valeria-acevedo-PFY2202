import { solicitarJson } from './http/solicitarJson'

export function consultarEstadisticas(opciones = {}) {
  return solicitarJson('/api/estadisticas', opciones)
}
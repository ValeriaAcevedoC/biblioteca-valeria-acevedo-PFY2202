import { solicitarJson } from './http/solicitarJson'

export function consultarGeneros(opciones = {}) {
  return solicitarJson('/api/generos', opciones)
}

export function consultarLibros(
  genero = 'Todos',
  opciones = {},
) {
  return solicitarJson('/api/libros', {
    ...opciones,
    parametros: {
      genero,
    },
  })
}

export function consultarLibro(id, opciones = {}) {
  return solicitarJson(`/api/libros/${id}`, opciones)
}
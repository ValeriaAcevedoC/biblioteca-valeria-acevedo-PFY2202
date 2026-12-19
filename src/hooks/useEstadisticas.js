import { consultarLibros } from '../services/librosService'
import { consultarUsuarios } from '../services/usuariosService'
import { calcularEstadisticas } from '../utils/calcularEstadisticas'
import { useConsulta } from './useConsulta'

function consultarTodosLosLibros() {
  return consultarLibros('Todos')
}

export function useEstadisticas() {
  const libros = useConsulta(
    'libros:Todos',
    consultarTodosLosLibros,
  )

  const usuarios = useConsulta(
    'usuarios',
    consultarUsuarios,
  )

  function reintentar() {
    if (libros.error) {
      libros.reintentar()
    }

    if (usuarios.error) {
      usuarios.reintentar()
    }
  }

  return {
    datos: calcularEstadisticas(
      libros.datos ?? [],
      usuarios.datos ?? [],
    ),
    cargando: libros.cargando || usuarios.cargando,
    error: libros.error || usuarios.error,
    reintentar,
  }
}
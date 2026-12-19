import { useCallback } from 'react'
import { useSelector } from 'react-redux'
import { seleccionarGeneroActual } from '../store/bibliotecaSlice'
import {
  consultarGeneros,
  consultarLibros,
} from '../services/librosService'
import { useConsulta } from './useConsulta'

export function useCatalogo() {
  const genero = useSelector(seleccionarGeneroActual)

  const consultaLibros = useCallback(
    () => consultarLibros(genero),
    [genero],
  )

  const generos = useConsulta(
    'generos',
    consultarGeneros,
  )

  const libros = useConsulta(
    `libros:${genero}`,
    consultaLibros,
  )

  return {
    generos,
    libros,
  }
}
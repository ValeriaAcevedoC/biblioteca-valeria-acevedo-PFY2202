import { libros } from './libros'
import { usuarios } from './usuarios'
import { generos } from './generos'
import { prestamos } from './prestamos'

export function obtenerEstadisticas() {
  const copiasTotales = libros.reduce(
    (total, libro) => total + libro.copiasTotales,
    0,
  )

  const prestamosActivos = prestamos.filter(
    (prestamo) => prestamo.estado === 'activo',
  ).length

  return {
    totalLibros: libros.length,
    totalUsuarios: usuarios.length,
    totalGeneros: generos.length,
    totalPrestamos: prestamos.length,
    prestamosActivos,
    prestamosDevueltos: prestamos.length - prestamosActivos,
    copiasTotales,
    copiasDisponibles: copiasTotales - prestamosActivos,
  }
}
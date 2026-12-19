import { libros } from './libros'
import { generos } from './generos'
import { prestamos } from './prestamos'
import { usuarios } from './usuarios'

export function obtenerPrestamosActivos(libroId) {
  return prestamos.filter(
    (prestamo) =>
      prestamo.libroId === libroId &&
      prestamo.estado === 'activo',
  )
}

export function obtenerPrestatarios(libroId) {
  return obtenerPrestamosActivos(libroId).map((prestamo) => ({
    ...usuarios.find((usuario) => usuario.id === prestamo.usuarioId),
    fechaPrestamo: prestamo.fechaPrestamo,
    fechaDevolucion: prestamo.fechaDevolucion,
  }))
}

export function completarLibro(libro) {
  const copiasPrestadas = obtenerPrestamosActivos(libro.id).length

  return {
    ...libro,
    genero: generos.find(
      (genero) => genero.id === libro.generoId,
    )?.nombre,
    copiasPrestadas,
    copiasDisponibles: libro.copiasTotales - copiasPrestadas,
    prestatarios: obtenerPrestatarios(libro.id),
  }
}

export function obtenerLibros(generoId = 'Todos') {
  const generosSeleccionados =
    generoId === 'Todos'
      ? generos
      : generos.filter((genero) => genero.id === generoId)

  return generosSeleccionados.flatMap((genero) =>
    libros
      .filter((libro) => libro.generoId === genero.id)
      .slice(0, 10)
      .map(completarLibro),
  )
}

export function obtenerLibroPorId(id) {
  const libro = libros.find(
    (elemento) => elemento.id === Number(id),
  )

  return libro ? completarLibro(libro) : null
}
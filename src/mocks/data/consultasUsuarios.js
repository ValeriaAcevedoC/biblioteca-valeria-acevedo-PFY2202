import { usuarios } from './usuarios'
import { prestamos } from './prestamos'
import { libros } from './libros'

export function obtenerPrestamosUsuario(usuarioId) {
  return prestamos
    .filter((prestamo) => prestamo.usuarioId === usuarioId)
    .map((prestamo) => ({
      ...prestamo,
      libro: libros.find(
        (libro) => libro.id === prestamo.libroId,
      ),
    }))
}

export function completarUsuario(usuario) {
  const prestamosUsuario = obtenerPrestamosUsuario(usuario.id)

  return {
    ...usuario,
    prestamos: prestamosUsuario,
    prestamosActivos: prestamosUsuario.filter(
      (prestamo) => prestamo.estado === 'activo',
    ).length,
    prestamosDevueltos: prestamosUsuario.filter(
      (prestamo) => prestamo.estado === 'devuelto',
    ).length,
  }
}

export function obtenerUsuarios() {
  return usuarios.map(completarUsuario)
}

export function obtenerUsuarioPorId(id) {
  const usuario = usuarios.find(
    (elemento) => elemento.id === Number(id),
  )

  return usuario ? completarUsuario(usuario) : null
}
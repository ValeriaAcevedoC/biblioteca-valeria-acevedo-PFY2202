export function calcularEstadisticas(libros = [], usuarios = []) {
  return {
    totalLibros: libros.length,

    totalUsuarios: usuarios.length,

    ejemplaresDisponibles: libros.reduce(
      (total, libro) => total + libro.copiasDisponibles,
      0,
    ),

    prestamosActivos: usuarios.reduce(
      (total, usuario) => total + usuario.prestamosActivos,
      0,
    ),
  }
}
export const OBTENER_USUARIOS = `
  query ObtenerUsuarios {
    usuarios {
      id
      nombre
      correo
      prestamosActivos
      prestamosDevueltos
    }
  }
`

export const OBTENER_USUARIO = `
  query ObtenerUsuario($id: ID!) {
    usuario(id: $id) {
      id
      nombre
      correo
      prestamosActivos
      prestamosDevueltos
      prestamos {
        id
        fechaPrestamo
        fechaDevolucion
        estado
        libro {
          id
          titulo
          autor
          isbn
          generoId
        }
      }
    }
  }
`
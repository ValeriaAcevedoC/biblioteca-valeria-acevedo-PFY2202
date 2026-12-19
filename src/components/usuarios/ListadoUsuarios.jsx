import TarjetaUsuario from './TarjetaUsuario'
import EstadoVacio from '../EstadoVacio'

function ListadoUsuarios({ usuarios }) {
  if (!usuarios.length) {
    return (
      <EstadoVacio
        titulo="No hay usuarios"
        mensaje="No encontramos usuarios registrados."
      />
    )
  }

  return (
    <>
      <p
        aria-live="polite"
        className="mb-5 text-sm text-gray-600"
      >
        Mostrando {usuarios.length} usuarios
      </p>

      <div className="grid gap-6 sm:grid-cols-2
        lg:grid-cols-3 xl:grid-cols-4">

        {usuarios.map((usuario) => (
          <TarjetaUsuario
            key={usuario.id}
            usuario={usuario}
          />
        ))}
      </div>
    </>
  )
}

export default ListadoUsuarios
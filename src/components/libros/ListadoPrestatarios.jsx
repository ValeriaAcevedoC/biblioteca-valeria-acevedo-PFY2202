import { Users } from 'lucide-react'
import TarjetaPrestatario from './TarjetaPrestatario'
import EstadoVacio from '../EstadoVacio'

function ListadoPrestatarios({ prestatarios }) {
  return (
    <section className="mt-10">
      <h2 className="flex items-center gap-3 text-2xl
        font-bold text-biblioteca-oscuro">
        <Users size={26} aria-hidden="true" />
        Usuarios con préstamos activos
      </h2>

      <p className="mb-6 mt-2 text-gray-600">
        Consulta quiénes tienen ejemplares de este libro.
      </p>

      {prestatarios.length === 0 ? (
        <EstadoVacio
          titulo="Sin préstamos activos"
          mensaje="Actualmente ningún usuario tiene prestado este libro."
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {prestatarios.map((usuario) => (
            <TarjetaPrestatario
              key={`${usuario.id}-${usuario.fechaPrestamo}`}
              usuario={usuario}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default ListadoPrestatarios
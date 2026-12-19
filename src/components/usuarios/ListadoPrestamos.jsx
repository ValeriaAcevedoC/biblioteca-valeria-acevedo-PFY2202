import { ClipboardList } from 'lucide-react'
import TarjetaPrestamo from './TarjetaPrestamo'
import EstadoVacio from '../EstadoVacio'

function ListadoPrestamos({ prestamos }) {
  return (
    <section className="mt-10">
      <h2 className="flex items-center gap-3 text-2xl
        font-bold text-biblioteca-oscuro">
        <ClipboardList size={26} aria-hidden="true" />
        Historial de préstamos
      </h2>

      <p className="mb-6 mt-2 text-gray-600">
        Consulta los libros prestados y devueltos por este usuario.
      </p>

      {prestamos.length === 0 ? (
        <EstadoVacio
          titulo="Sin préstamos registrados"
          mensaje="Este usuario todavía no tiene préstamos asociados."
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2
          lg:grid-cols-3">
          {prestamos.map((prestamo) => (
            <TarjetaPrestamo
              key={prestamo.id}
              prestamo={prestamo}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default ListadoPrestamos
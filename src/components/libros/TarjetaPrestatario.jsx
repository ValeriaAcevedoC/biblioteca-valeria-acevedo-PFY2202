import { UserRound, CalendarDays, Mail } from 'lucide-react'
import { formatearFecha } from '../../utils/formatearFecha'

function TarjetaPrestatario({ usuario }) {
  return (
    <article className="rounded-xl border border-gray-200
      bg-white p-5 shadow-sm">

      <div className="flex items-center gap-4">
        <div className="rounded-full bg-biblioteca-crema
          p-3 text-biblioteca-verde">
          <UserRound size={26} aria-hidden="true" />
        </div>

        <div>
          <h3 className="font-bold text-biblioteca-oscuro">
            {usuario.nombre}
          </h3>

          <span className="text-xs font-medium text-amber-700">
            Préstamo activo
          </span>
        </div>
      </div>

      <div className="mt-5 space-y-3 text-sm text-gray-600">
        <p className="flex items-center gap-2">
          <Mail size={16} aria-hidden="true" />
          {usuario.correo}
        </p>

        <p className="flex items-center gap-2">
          <CalendarDays size={16} aria-hidden="true" />
          Préstamo: {formatearFecha(usuario.fechaPrestamo)}
        </p>

        <p className="flex items-center gap-2">
          <CalendarDays size={16} aria-hidden="true" />
          Devolución: {formatearFecha(usuario.fechaDevolucion)}
        </p>
      </div>
    </article>
  )
}

export default TarjetaPrestatario
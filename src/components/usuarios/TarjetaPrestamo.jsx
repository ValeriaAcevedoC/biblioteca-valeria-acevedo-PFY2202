import { Link } from 'react-router'
import { BookOpen, CalendarDays, ArrowRight } from 'lucide-react'
import { formatearFecha } from '../../utils/formatearFecha'

function TarjetaPrestamo({ prestamo }) {
  const activo = prestamo.estado === 'activo'

  return (
    <article className="rounded-xl border border-gray-200
      bg-white p-6 shadow-sm">

      <div className="flex flex-wrap items-center
        justify-between gap-3">

        <div className="rounded-lg bg-biblioteca-crema
          p-3 text-biblioteca-verde">
          <BookOpen size={26} aria-hidden="true" />
        </div>

        <span
          className={`rounded-full px-3 py-1
            text-xs font-semibold ${
              activo
                ? 'bg-amber-100 text-amber-800'
                : 'bg-green-100 text-green-800'
            }`}
        >
          {activo ? 'Activo' : 'Devuelto'}
        </span>
      </div>

      <h3 className="mt-4 text-xl font-bold
        text-biblioteca-oscuro">
        {prestamo.libro.titulo}
      </h3>

      <p className="mt-1 text-sm text-gray-600">
        {prestamo.libro.autor}
      </p>

      <p className="mt-2 text-xs text-gray-500">
        ISBN: {prestamo.libro.isbn}
      </p>

      <div className="my-5 space-y-3 border-t
        border-gray-200 pt-4 text-sm text-gray-600">

        <p className="flex items-center gap-2">
          <CalendarDays size={17} aria-hidden="true" />
          Préstamo: {formatearFecha(prestamo.fechaPrestamo)}
        </p>

        <p className="flex items-center gap-2">
          <CalendarDays size={17} aria-hidden="true" />
          Devolución: {formatearFecha(prestamo.fechaDevolucion)}
        </p>
      </div>

      <Link
        to={`/libros/${prestamo.libro.id}`}
        aria-label={`Ver libro ${prestamo.libro.titulo}`}
        className="flex items-center justify-center gap-2
          rounded-lg border border-biblioteca-verde
          px-4 py-3 font-semibold text-biblioteca-verde
          hover:bg-biblioteca-crema"
      >
        Ver libro
        <ArrowRight size={18} aria-hidden="true" />
      </Link>
    </article>
  )
}

export default TarjetaPrestamo
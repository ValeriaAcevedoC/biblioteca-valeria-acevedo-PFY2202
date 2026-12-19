import { UserRound, Mail, ArrowRight } from 'lucide-react'
import { Link } from 'react-router'

function TarjetaUsuario({ usuario }) {
  return (
    <article className="flex flex-col rounded-2xl
      border border-gray-200 bg-white p-6 shadow-sm
      transition-shadow hover:shadow-lg">

      <div className="flex items-center gap-4">
        <div className="rounded-full bg-biblioteca-crema
          p-4 text-biblioteca-verde">
          <UserRound size={30} aria-hidden="true" />
        </div>

        <div>
          <h2 className="text-lg font-bold text-biblioteca-oscuro">
            {usuario.nombre}
          </h2>

          <p className="mt-1 flex items-center gap-2
            break-all text-sm text-gray-600">
            <Mail size={15} aria-hidden="true" />
            {usuario.correo}
          </p>
        </div>
      </div>

      <div className="my-6 grid grid-cols-2 gap-4">
        <div className="rounded-xl bg-amber-50 p-4 text-center">
          <p className="text-2xl font-bold text-amber-700">
            {usuario.prestamosActivos}
          </p>

          <p className="text-sm text-gray-600">
            Préstamos activos
          </p>
        </div>

        <div className="rounded-xl bg-green-50 p-4 text-center">
          <p className="text-2xl font-bold text-green-700">
            {usuario.prestamosDevueltos}
          </p>

          <p className="text-sm text-gray-600">
            Devueltos
          </p>
        </div>
      </div>

      <Link
        to={`/usuarios/${usuario.id}`}
        aria-label={`Ver préstamos de ${usuario.nombre}`}
        className="mt-auto flex items-center justify-center
          gap-2 rounded-lg bg-biblioteca-verde px-4 py-3
          font-semibold text-white hover:bg-biblioteca-oscuro"
      >
        Ver préstamos
        <ArrowRight size={18} aria-hidden="true" />
      </Link>
    </article>
  )
}

export default TarjetaUsuario
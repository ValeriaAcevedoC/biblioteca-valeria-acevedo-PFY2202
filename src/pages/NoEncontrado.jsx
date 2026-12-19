import { Link } from 'react-router'
import { BookX } from 'lucide-react'

function NoEncontrado() {
  return (
    <section className="mx-auto max-w-xl px-6 py-20 text-center">
      <BookX
        size={80}
        className="mx-auto mb-6 text-biblioteca-verde"
        aria-hidden="true"
      />

      <h1 className="text-6xl font-bold text-biblioteca-oscuro">
        404
      </h1>

      <h2 className="mt-4 text-2xl font-semibold">
        Página no encontrada
      </h2>

      <p className="mt-4 text-gray-600">
        La página que estás buscando no existe o no está disponible.
      </p>

      <Link
        to="/"
        className="mt-8 inline-block rounded-lg
          bg-biblioteca-verde px-6 py-3 text-white
          hover:bg-biblioteca-oscuro"
      >
        Volver al inicio
      </Link>
    </section>
  )
}

export default NoEncontrado
import { Link } from 'react-router'
import { BookOpen, ArrowRight, Users } from 'lucide-react'
import EstadisticasBiblioteca from '../components/inicio/EstadisticasBiblioteca'

function Inicio() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl
        items-center gap-12 px-6 py-16 lg:grid-cols-2">

        <div>
          <span className="font-semibold uppercase
            tracking-widest text-biblioteca-verde">
            Tu biblioteca digital
          </span>

          <h1 className="mt-6 text-5xl font-bold
            leading-tight text-biblioteca-oscuro
            lg:text-6xl">
            Un mundo de historias por descubrir
          </h1>

          <p className="mt-6 text-lg leading-relaxed
            text-gray-600">
            Explora nuestra colección de libros,
            consulta la disponibilidad de ejemplares
            y conoce los préstamos de nuestra comunidad
            lectora.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/libros"
              className="inline-flex items-center gap-3
                rounded-lg bg-biblioteca-verde px-6 py-4
                font-semibold text-white
                hover:bg-biblioteca-oscuro"
            >
              Explorar catálogo
              <ArrowRight size={20} aria-hidden="true" />
            </Link>

            <Link
              to="/usuarios"
              className="inline-flex items-center gap-3
                rounded-lg border border-biblioteca-verde
                px-6 py-4 font-semibold
                text-biblioteca-verde hover:bg-white"
            >
              <Users size={20} aria-hidden="true" />
              Ver usuarios
            </Link>
          </div>
        </div>

        <div className="flex min-h-80 items-center
          justify-center rounded-3xl
          bg-biblioteca-oscuro shadow-xl">

          <BookOpen
            size={150}
            strokeWidth={1}
            className="text-biblioteca-dorado"
            aria-hidden="true"
          />
        </div>
      </section>

      <EstadisticasBiblioteca />
    </>
  )
}

export default Inicio
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import PortadaLibro from './PortadaLibro'
import DisponibilidadLibro from './DisponibilidadLibro'

function TarjetaLibro({ libro }) {
  return (
    <article className="flex flex-col overflow-hidden
      rounded-2xl border border-gray-200 bg-white
      shadow-sm transition-shadow hover:shadow-lg">

      <PortadaLibro libro={libro} />

      <div className="flex flex-1 flex-col p-5">
        <span className="mb-3 self-start rounded-full
          bg-biblioteca-crema px-3 py-1 text-xs
          font-medium text-biblioteca-verde">
          {libro.genero}
        </span>

        <h2 className="text-xl font-bold text-biblioteca-oscuro">
          {libro.titulo}
        </h2>

        <p className="mt-1 text-sm text-gray-600">
          {libro.autor}
        </p>

        <p className="mb-5 mt-2 text-xs text-gray-500">
          ISBN: {libro.isbn}
        </p>

        <div className="mt-auto">
          <DisponibilidadLibro libro={libro} />

          <Link
            to={`/libros/${libro.id}`}
            aria-label={`Ver detalle de ${libro.titulo}`}
            className="mt-5 flex items-center justify-center
              gap-2 rounded-lg bg-biblioteca-verde px-4
              py-3 text-sm font-semibold text-white
              hover:bg-biblioteca-oscuro"
          >
            Ver detalle
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  )
}

export default TarjetaLibro
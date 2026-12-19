import PortadaLibro from './PortadaLibro'
import DisponibilidadLibro from './DisponibilidadLibro'

function CabeceraDetalleLibro({ libro }) {
  return (
    <section className="grid gap-8 rounded-2xl
      bg-white p-6 shadow-sm md:grid-cols-2">

      <div className="overflow-hidden rounded-xl">
        <PortadaLibro libro={libro} />
      </div>

      <div>
        <span className="rounded-full bg-biblioteca-crema
          px-4 py-2 text-sm text-biblioteca-verde">
          {libro.genero}
        </span>

        <h1 className="mt-5 text-4xl font-bold
          text-biblioteca-oscuro">
          {libro.titulo}
        </h1>

        <p className="mt-3 text-xl text-gray-600">
          {libro.autor}
        </p>

        <p className="mt-3 text-sm text-gray-500">
          ISBN: {libro.isbn}
        </p>

        <div className="mt-8 border-t border-gray-200 pt-6">
          <h2 className="mb-4 text-xl font-semibold
            text-biblioteca-oscuro">
            Disponibilidad de ejemplares
          </h2>

          <DisponibilidadLibro libro={libro} />
        </div>
      </div>
    </section>
  )
}

export default CabeceraDetalleLibro
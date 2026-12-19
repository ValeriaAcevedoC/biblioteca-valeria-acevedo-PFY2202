import { BookOpen } from 'lucide-react'

function EstadoVacio({
  titulo = 'No hay resultados',
  mensaje = 'No encontramos información disponible.',
}) {
  return (
    <div className="rounded-xl border border-gray-200
      bg-white px-6 py-12 text-center">
      <BookOpen
        size={48}
        className="mx-auto mb-4 text-biblioteca-verde"
        aria-hidden="true"
      />

      <h2 className="text-xl font-semibold
        text-biblioteca-oscuro">
        {titulo}
      </h2>

      <p className="mt-3 text-gray-600">
        {mensaje}
      </p>
    </div>
  )
}

export default EstadoVacio
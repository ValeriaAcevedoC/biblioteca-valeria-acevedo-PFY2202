import { BookOpen } from 'lucide-react'

const colores = {
  fantasia: 'bg-emerald-900',
  romance: 'bg-rose-900',
  misterio: 'bg-slate-800',
  'ciencia-ficcion': 'bg-indigo-900',
}

function PortadaLibro({ libro }) {
  const color = colores[libro.generoId] || 'bg-biblioteca-oscuro'

  return (
    <div
      className={`${color} flex min-h-64 flex-col
        items-center justify-center gap-4 p-6
        text-center text-white`}
    >
      <BookOpen
        size={48}
        strokeWidth={1.3}
        className="text-biblioteca-dorado"
        aria-hidden="true"
      />

      <span className="font-serif text-2xl font-bold">
        {libro.titulo}
      </span>

      <span className="text-sm text-white/80">
        {libro.autor}
      </span>

      <div className="h-px w-16 bg-biblioteca-dorado" />
    </div>
  )
}

export default PortadaLibro
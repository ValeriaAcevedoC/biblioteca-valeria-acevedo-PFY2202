import { BookOpen } from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-biblioteca-oscuro px-6 py-8 text-white">
      <div className="mx-auto max-w-7xl text-center">
        <div className="mb-3 flex items-center justify-center gap-2">
          <BookOpen size={22} aria-hidden="true" />

          <span className="font-semibold">
            Lecturas para Todos
          </span>
        </div>

        <p className="text-sm text-white/80">
          Un espacio para aprender, imaginar y descubrir.
        </p>

        <p className="mt-4 text-xs text-white/70">
          © 2026 Lecturas para Todos · Proyecto académico Duoc UC
        </p>
      </div>
    </footer>
  )
}

export default Footer
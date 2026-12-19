import { BookOpen, BookCheck, ClipboardList } from 'lucide-react'

function ResumenPrestamos({ usuario }) {
  const estadisticas = [
    {
      titulo: 'Préstamos totales',
      cantidad: usuario.prestamos.length,
      icono: ClipboardList,
      color: 'bg-biblioteca-crema text-biblioteca-verde',
    },
    {
      titulo: 'Préstamos activos',
      cantidad: usuario.prestamosActivos,
      icono: BookOpen,
      color: 'bg-amber-50 text-amber-700',
    },
    {
      titulo: 'Préstamos devueltos',
      cantidad: usuario.prestamosDevueltos,
      icono: BookCheck,
      color: 'bg-green-50 text-green-700',
    },
  ]

  return (
    <section
      aria-label="Resumen de préstamos"
      className="my-8 grid gap-5 sm:grid-cols-3"
    >
      {estadisticas.map((estadistica) => (
        <article
          key={estadistica.titulo}
          className={`${estadistica.color}
            rounded-xl p-6 text-center`}
        >
          <estadistica.icono
            size={32}
            className="mx-auto mb-3"
            aria-hidden="true"
          />

          <p className="text-3xl font-bold">
            {estadistica.cantidad}
          </p>

          <p className="mt-2 font-medium">
            {estadistica.titulo}
          </p>
        </article>
      ))}
    </section>
  )
}

export default ResumenPrestamos
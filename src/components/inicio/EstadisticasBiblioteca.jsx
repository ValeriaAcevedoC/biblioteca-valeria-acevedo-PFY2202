import {
  LibraryBig,
  Users,
  BookOpen,
  ClipboardList,
} from 'lucide-react'

import { useEstadisticas } from '../../hooks/useEstadisticas'
import EstadoConsulta from '../EstadoConsulta'
import TarjetaEstadistica from './TarjetaEstadistica'

function EstadisticasBiblioteca() {
  const consulta = useEstadisticas()
  const datos = consulta.datos

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <header className="mb-8 text-center">
        <span className="text-sm font-semibold uppercase
          tracking-widest text-biblioteca-verde">
          Nuestra biblioteca en cifras
        </span>

        <h2 className="mt-3 text-3xl font-bold
          text-biblioteca-oscuro">
          Una comunidad que crece
        </h2>

        <p className="mt-3 text-gray-600">
          Conoce nuestra colección y actividad lectora.
        </p>
      </header>

      <EstadoConsulta
        cargando={consulta.cargando}
        error={consulta.error}
        reintentar={consulta.reintentar}
        mensajeCarga="Cargando estadísticas..."
      >
        <div className="grid grid-cols-1 gap-5
          sm:grid-cols-2 lg:grid-cols-4">

          <TarjetaEstadistica
            titulo="Libros en el catálogo"
            cantidad={datos.totalLibros}
            icono={LibraryBig}
          />

          <TarjetaEstadistica
            titulo="Usuarios registrados"
            cantidad={datos.totalUsuarios}
            icono={Users}
          />

          <TarjetaEstadistica
            titulo="Ejemplares disponibles"
            cantidad={datos.ejemplaresDisponibles}
            icono={BookOpen}
          />

          <TarjetaEstadistica
            titulo="Préstamos activos"
            cantidad={datos.prestamosActivos}
            icono={ClipboardList}
          />
        </div>
      </EstadoConsulta>
    </section>
  )
}

export default EstadisticasBiblioteca
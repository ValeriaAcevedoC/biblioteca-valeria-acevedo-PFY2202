import { useCatalogo } from '../hooks/useCatalogo'
import EstadoConsulta from '../components/EstadoConsulta'
import FiltroGeneros from '../components/libros/FiltroGeneros'
import ListadoLibros from '../components/libros/ListadoLibros'

function Libros() {
  const { generos, libros } = useCatalogo()

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <header className="mb-8">
        <span className="text-sm font-semibold uppercase
          tracking-widest text-biblioteca-verde">
          Nuestra colección
        </span>

        <h1 className="mt-3 text-4xl font-bold
          text-biblioteca-oscuro">
          Catálogo de libros
        </h1>

        <p className="mt-3 text-gray-600">
          Explora nuestra colección y consulta la disponibilidad
          de ejemplares por género literario.
        </p>
      </header>

      <EstadoConsulta
        cargando={generos.cargando}
        error={generos.error}
        reintentar={generos.reintentar}
        mensajeCarga="Cargando géneros literarios..."
      >
        <FiltroGeneros generos={generos.datos ?? []} />
      </EstadoConsulta>

      <EstadoConsulta
        cargando={libros.cargando}
        error={libros.error}
        reintentar={libros.reintentar}
        mensajeCarga="Cargando catálogo de libros..."
      >
        <ListadoLibros libros={libros.datos ?? []} />
      </EstadoConsulta>
    </section>
  )
}

export default Libros
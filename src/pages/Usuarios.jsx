import { useUsuarios } from '../hooks/useUsuarios'
import EstadoConsulta from '../components/EstadoConsulta'
import ListadoUsuarios from '../components/usuarios/ListadoUsuarios'

function Usuarios() {
  const consulta = useUsuarios()

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <header className="mb-8">
        <span className="text-sm font-semibold uppercase
          tracking-widest text-biblioteca-verde">
          Nuestra comunidad
        </span>

        <h1 className="mt-3 text-4xl font-bold
          text-biblioteca-oscuro">
          Usuarios de la biblioteca
        </h1>

        <p className="mt-3 text-gray-600">
          Conoce a nuestra comunidad lectora y consulta
          los préstamos asociados a cada usuario.
        </p>
      </header>

      <EstadoConsulta
        cargando={consulta.cargando}
        error={consulta.error}
        reintentar={consulta.reintentar}
        mensajeCarga="Cargando usuarios de la biblioteca..."
      >
        <ListadoUsuarios usuarios={consulta.datos ?? []} />
      </EstadoConsulta>
    </section>
  )
}

export default Usuarios
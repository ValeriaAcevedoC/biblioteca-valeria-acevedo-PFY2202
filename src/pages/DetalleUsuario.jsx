import { Link, useParams } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import { useDetalleUsuario } from '../hooks/useDetalleUsuario'
import EstadoConsulta from '../components/EstadoConsulta'
import CabeceraDetalleUsuario from '../components/usuarios/CabeceraDetalleUsuario'
import ResumenPrestamos from '../components/usuarios/ResumenPrestamos'
import ListadoPrestamos from '../components/usuarios/ListadoPrestamos'

function DetalleUsuario() {
  const { id } = useParams()
  const consulta = useDetalleUsuario(id)

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">

      <Link
        to="/usuarios"
        className="mb-8 inline-flex items-center gap-2
          font-semibold text-biblioteca-verde
          hover:underline"
      >
        <ArrowLeft size={20} aria-hidden="true" />
        Volver a usuarios
      </Link>

      <EstadoConsulta
        cargando={consulta.cargando}
        error={consulta.error}
        reintentar={consulta.reintentar}
        mensajeCarga="Cargando información del usuario..."
      >
        {consulta.datos && (
          <>
            <CabeceraDetalleUsuario usuario={consulta.datos} />

            <ResumenPrestamos usuario={consulta.datos} />

            <ListadoPrestamos
              prestamos={consulta.datos.prestamos}
            />
          </>
        )}
      </EstadoConsulta>
    </section>
  )
}

export default DetalleUsuario
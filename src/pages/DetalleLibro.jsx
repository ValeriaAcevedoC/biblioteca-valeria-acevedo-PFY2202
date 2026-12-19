import { Link, useParams } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import { useDetalleLibro } from '../hooks/useDetalleLibro'
import EstadoConsulta from '../components/EstadoConsulta'
import CabeceraDetalleLibro from '../components/libros/CabeceraDetalleLibro'
import ListadoPrestatarios from '../components/libros/ListadoPrestatarios'

function DetalleLibro() {
  const { id } = useParams()
  const consulta = useDetalleLibro(id)

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <Link
        to="/libros"
        className="mb-8 inline-flex items-center gap-2
          font-semibold text-biblioteca-verde
          hover:underline"
      >
        <ArrowLeft size={20} aria-hidden="true" />
        Volver al catálogo
      </Link>

      <EstadoConsulta
        cargando={consulta.cargando}
        error={consulta.error}
        reintentar={consulta.reintentar}
        mensajeCarga="Cargando detalle del libro..."
      >
        {consulta.datos && (
          <>
            <CabeceraDetalleLibro libro={consulta.datos} />

            <ListadoPrestatarios
              prestatarios={consulta.datos.prestatarios}
            />
          </>
        )}
      </EstadoConsulta>
    </section>
  )
}

export default DetalleLibro
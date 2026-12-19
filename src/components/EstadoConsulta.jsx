import IndicadorCarga from './IndicadorCarga'
import MensajeError from './MensajeError'

function EstadoConsulta({
  cargando,
  error,
  reintentar,
  mensajeCarga,
  children,
}) {
  if (cargando) {
    return (
      <IndicadorCarga mensaje={mensajeCarga} />
    )
  }

  if (error) {
    return (
      <MensajeError
        mensaje={error.message}
        reintentar={reintentar}
      />
    )
  }

  return children
}

export default EstadoConsulta
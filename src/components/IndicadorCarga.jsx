import { LoaderCircle } from 'lucide-react'

function IndicadorCarga({
  mensaje = 'Cargando información...',
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center
        justify-center gap-4 py-16"
    >
      <LoaderCircle
        size={42}
        className="animate-spin text-biblioteca-verde"
        aria-hidden="true"
      />

      <p className="font-medium text-biblioteca-verde">
        {mensaje}
      </p>
    </div>
  )
}

export default IndicadorCarga
import { AlertCircle, RefreshCw } from 'lucide-react'

function MensajeError({ mensaje, reintentar }) {
  return (
    <div
      role="alert"
      className="mx-auto my-8 max-w-xl rounded-xl
        border border-red-200 bg-red-50 p-6 text-center"
    >
      <AlertCircle
        size={40}
        className="mx-auto mb-4 text-red-600"
        aria-hidden="true"
      />

      <h2 className="text-xl font-bold text-red-800">
        No pudimos cargar la información
      </h2>

      <p className="mt-3 text-red-700">
        {mensaje}
      </p>

      {reintentar && (
        <button
          type="button"
          onClick={reintentar}
          className="mx-auto mt-5 flex items-center
            gap-2 rounded-lg bg-biblioteca-verde
            px-5 py-3 font-semibold text-white
            hover:bg-biblioteca-oscuro"
        >
          <RefreshCw size={18} aria-hidden="true" />
          Reintentar
        </button>
      )}
    </div>
  )
}

export default MensajeError
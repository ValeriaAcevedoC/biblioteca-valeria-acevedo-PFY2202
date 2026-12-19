function DisponibilidadLibro({ libro }) {
  const disponible = libro.copiasDisponibles > 0

  const porcentaje = libro.copiasTotales > 0
    ? (libro.copiasDisponibles / libro.copiasTotales) * 100
    : 0

  return (
    <section aria-label="Disponibilidad de ejemplares">
      <span
        className={`inline-block rounded-full px-3 py-1
          text-xs font-semibold ${
            disponible
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          }`}
      >
        {disponible ? 'Disponible' : 'Sin disponibilidad'}
      </span>

      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        <div>
          <p className="text-xl font-bold">
            {libro.copiasTotales}
          </p>
          <p className="text-xs text-gray-600">Totales</p>
        </div>

        <div>
          <p className="text-xl font-bold text-amber-700">
            {libro.copiasPrestadas}
          </p>
          <p className="text-xs text-gray-600">Prestadas</p>
        </div>

        <div>
          <p className="text-xl font-bold text-green-700">
            {libro.copiasDisponibles}
          </p>
          <p className="text-xs text-gray-600">Disponibles</p>
        </div>
      </div>

      <div
        role="progressbar"
        aria-label="Porcentaje de copias disponibles"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(porcentaje)}
        className="mt-4 h-2 overflow-hidden
          rounded-full bg-amber-200"
      >
        <div
          className="h-full rounded-full bg-biblioteca-verde"
          style={{ width: `${porcentaje}%` }}
        />
      </div>
    </section>
  )
}

export default DisponibilidadLibro
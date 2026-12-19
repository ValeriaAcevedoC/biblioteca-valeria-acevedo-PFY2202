function TarjetaEstadistica({ titulo, cantidad, icono: Icono }) {
  return (
    <article className="rounded-2xl border border-gray-200
      bg-white p-6 text-center shadow-sm">

      <div className="mx-auto mb-4 flex h-14 w-14
        items-center justify-center rounded-full
        bg-biblioteca-crema text-biblioteca-verde">

        <Icono size={28} aria-hidden="true" />
      </div>

      <p className="text-3xl font-bold text-biblioteca-oscuro">
        {cantidad}
      </p>

      <h3 className="mt-2 text-sm font-medium text-gray-600">
        {titulo}
      </h3>
    </article>
  )
}

export default TarjetaEstadistica
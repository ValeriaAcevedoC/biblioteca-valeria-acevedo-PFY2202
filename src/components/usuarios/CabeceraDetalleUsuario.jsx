import { UserRound, Mail } from 'lucide-react'

function CabeceraDetalleUsuario({ usuario }) {
  return (
    <section className="rounded-2xl border border-gray-200
      bg-white p-8 shadow-sm">

      <div className="flex flex-wrap items-center gap-6">
        <div className="rounded-full bg-biblioteca-crema
          p-6 text-biblioteca-verde">
          <UserRound size={48} aria-hidden="true" />
        </div>

        <div>
          <span className="text-sm font-semibold uppercase
            tracking-widest text-biblioteca-verde">
            Perfil del lector
          </span>

          <h1 className="mt-2 text-3xl font-bold
            text-biblioteca-oscuro">
            {usuario.nombre}
          </h1>

          <p className="mt-3 flex items-center gap-2
            text-gray-600">
            <Mail size={18} aria-hidden="true" />
            {usuario.correo}
          </p>
        </div>
      </div>
    </section>
  )
}

export default CabeceraDetalleUsuario
import { useDispatch, useSelector } from 'react-redux'
import {
  seleccionarGenero,
  seleccionarGeneroActual,
} from '../../store/bibliotecaSlice'

function FiltroGeneros({ generos }) {
  const dispatch = useDispatch()
  const seleccionado = useSelector(seleccionarGeneroActual)

  const opciones = [
    { id: 'Todos', nombre: 'Todos' },
    ...generos,
  ]

  return (
    <section className="mb-8" aria-label="Filtros del catálogo">
      <h2 className="mb-4 text-lg font-semibold
        text-biblioteca-oscuro">
        Géneros literarios
      </h2>

      <div className="flex flex-wrap gap-3">
        {opciones.map((genero) => (
          <button
            key={genero.id}
            type="button"
            aria-pressed={seleccionado === genero.id}
            onClick={() => dispatch(seleccionarGenero(genero.id))}
            className={`rounded-full border px-5 py-2
              text-sm font-medium transition-colors ${
                seleccionado === genero.id
                  ? 'border-biblioteca-verde bg-biblioteca-verde text-white'
                  : 'border-gray-300 bg-white text-biblioteca-verde hover:bg-green-50'
              }`}
          >
            {genero.nombre}
          </button>
        ))}
      </div>
    </section>
  )
}

export default FiltroGeneros
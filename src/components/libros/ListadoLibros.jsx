import TarjetaLibro from './TarjetaLibro'
import EstadoVacio from '../EstadoVacio'

function ListadoLibros({ libros }) {
  if (!libros.length) {
    return (
      <EstadoVacio
        titulo="No encontramos libros"
        mensaje="No hay libros disponibles para este género."
      />
    )
  }

  return (
    <>
      <p
        aria-live="polite"
        className="mb-5 text-sm text-gray-600"
      >
        Mostrando {libros.length} libros
      </p>

      <div className="grid grid-cols-1 gap-6
        sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {libros.map((libro) => (
          <TarjetaLibro
            key={libro.id}
            libro={libro}
          />
        ))}
      </div>
    </>
  )
}

export default ListadoLibros
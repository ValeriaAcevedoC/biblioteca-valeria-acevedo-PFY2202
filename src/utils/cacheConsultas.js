export function crearCacheConsultas(
  duracion = 60000,
  reloj = Date.now,
) {
  const registros = new Map()

  function obtener(clave) {
    const registro = registros.get(clave)

    if (!registro) {
      return undefined
    }

    if (reloj() >= registro.expiracion) {
      registros.delete(clave)
      return undefined
    }

    return registro.datos
  }

  function guardar(clave, datos) {
    registros.set(clave, {
      datos,
      expiracion: reloj() + duracion,
    })
  }

  function invalidar(clave) {
    registros.delete(clave)
  }

  function limpiar() {
    registros.clear()
  }

  return {
    obtener,
    guardar,
    invalidar,
    limpiar,
  }
}

export const cacheConsultas = crearCacheConsultas()
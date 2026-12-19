export function crearGestorPeticiones() {
  const pendientes = new Map()

  function ejecutar(clave, consulta) {
    if (pendientes.has(clave)) {
      return pendientes.get(clave)
    }

    const promesa = Promise.resolve()
      .then(consulta)
      .finally(() => {
        pendientes.delete(clave)
      })

    pendientes.set(clave, promesa)

    return promesa
  }

  return {
    ejecutar,
  }
}

export const gestorPeticiones = crearGestorPeticiones()
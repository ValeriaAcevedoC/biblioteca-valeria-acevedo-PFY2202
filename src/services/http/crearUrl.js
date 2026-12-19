export function crearUrl(ruta, parametros = {}) {
  const url = new URL(ruta, window.location.origin)

  Object.entries(parametros).forEach(([clave, valor]) => {
    if (valor !== undefined && valor !== null) {
      url.searchParams.set(clave, String(valor))
    }
  })

  return url.toString()
}
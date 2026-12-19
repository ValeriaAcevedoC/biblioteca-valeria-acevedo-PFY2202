export function ejecutarConsulta({
  clave,
  consulta,
  cache,
  gestor,
}) {
  const datosGuardados = cache.obtener(clave)

  if (datosGuardados !== undefined) {
    return Promise.resolve(datosGuardados)
  }

  return gestor.ejecutar(clave, async () => {
    const datos = await consulta()

    cache.guardar(clave, datos)

    return datos
  })
}
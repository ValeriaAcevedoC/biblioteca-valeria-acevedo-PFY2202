import { crearUrl } from './crearUrl'
import { validarRespuesta } from './erroresHttp'
import { parsearJson } from './parsearJson'
import { crearControlPeticion } from './crearControlPeticion'
import { normalizarError } from './normalizarError'

export async function solicitarJson(ruta, opciones = {}) {
  const {
    parametros = {},
    timeout = 8000,
    signal,
    ...configuracion
  } = opciones

  const control = crearControlPeticion(signal, timeout)

  try {
    const respuesta = await fetch(
      crearUrl(ruta, parametros),
      {
        ...configuracion,
        signal: control.signal,
      },
    )

    validarRespuesta(respuesta)

    return await parsearJson(respuesta)
  } catch (error) {
    throw normalizarError(error, control)
  } finally {
    control.limpiar()
  }
}
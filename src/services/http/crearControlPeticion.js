export function crearControlPeticion(
  signalExterna,
  timeout = 8000,
) {
  const controller = new AbortController()
  let tiempoAgotado = false

  const cancelar = () => {
    controller.abort()
  }

  if (signalExterna?.aborted) {
    cancelar()
  } else {
    signalExterna?.addEventListener(
      'abort',
      cancelar,
      { once: true },
    )
  }

  const temporizador = setTimeout(() => {
    tiempoAgotado = true
    cancelar()
  }, timeout)

  function limpiar() {
    clearTimeout(temporizador)

    signalExterna?.removeEventListener(
      'abort',
      cancelar,
    )
  }

  return {
    signal: controller.signal,
    esTimeout: () => tiempoAgotado,
    limpiar,
  }
}
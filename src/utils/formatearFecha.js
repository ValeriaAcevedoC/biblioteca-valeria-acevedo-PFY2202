export function formatearFecha(fecha) {
  if (!fecha) {
    return 'Sin fecha'
  }

  const valor = new Date(`${fecha}T00:00:00`)

  if (Number.isNaN(valor.getTime())) {
    return 'Fecha inválida'
  }

  return new Intl.DateTimeFormat('es-CL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(valor)
}
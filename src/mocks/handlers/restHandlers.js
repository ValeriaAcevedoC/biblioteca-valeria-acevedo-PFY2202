import { http, HttpResponse, delay } from 'msw'
import { generos } from '../data/generos'
import {
  obtenerLibros,
  obtenerLibroPorId,
} from '../data/consultasLibros'
import {
  obtenerEstadisticas,
} from '../data/consultasEstadisticas'
import { simularError } from '../simularErrores'

export const restHandlers = [
  http.get('*/api/generos', async () => {
    await delay(300)

    const error = simularError('generos')

    if (error) {
      return error
    }

    return HttpResponse.json(generos)
  }),

  http.get('*/api/libros', async ({ request }) => {
    await delay(500)

    const error = simularError('libros')

    if (error) {
      return error
    }

    const url = new URL(request.url)
    const generoId = url.searchParams.get('genero') || 'Todos'

    return HttpResponse.json(obtenerLibros(generoId))
  }),

  http.get('*/api/libros/:id', async ({ params }) => {
    await delay(300)

    const error = simularError('detalleLibro')

    if (error) {
      return error
    }

    const libro = obtenerLibroPorId(params.id)

    if (!libro) {
      return HttpResponse.json(
        { mensaje: 'Libro no encontrado' },
        { status: 404 },
      )
    }

    return HttpResponse.json(libro)
  }),

  http.get('*/api/estadisticas', async () => {
    await delay(300)

    const error = simularError('estadisticas')

    if (error) {
      return error
    }

    return HttpResponse.json(obtenerEstadisticas())
  }),
]
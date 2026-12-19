import { describe, test, expect } from '@jest/globals'
import { crearUrl } from '../../../services/http/crearUrl'

describe('Construcción de URL', () => {
  test('construye una URL utilizando el origen actual', () => {
    expect(crearUrl('/api/libros')).toBe(
      `${window.location.origin}/api/libros`,
    )
  })

  test('agrega parámetros de consulta', () => {
    const url = new URL(
      crearUrl('/api/libros', {
        genero: 'Fantasía',
      }),
    )

    expect(url.pathname).toBe('/api/libros')
    expect(url.searchParams.get('genero')).toBe('Fantasía')
  })

  test('permite agregar múltiples parámetros', () => {
    const url = new URL(
      crearUrl('/api/libros', {
        genero: 'Romance',
        pagina: 2,
      }),
    )

    expect(url.searchParams.get('genero')).toBe('Romance')
    expect(url.searchParams.get('pagina')).toBe('2')
  })

  test('omite parámetros undefined', () => {
    const url = new URL(
      crearUrl('/api/libros', {
        genero: undefined,
      }),
    )

    expect(url.searchParams.has('genero')).toBe(false)
  })

  test('omite parámetros null', () => {
    const url = new URL(
      crearUrl('/api/libros', {
        genero: null,
      }),
    )

    expect(url.searchParams.has('genero')).toBe(false)
  })

  test('conserva valores numéricos, booleanos y vacíos', () => {
    const url = new URL(
      crearUrl('/api/libros', {
        pagina: 0,
        disponible: false,
        busqueda: '',
      }),
    )

    expect(url.searchParams.get('pagina')).toBe('0')
    expect(url.searchParams.get('disponible')).toBe('false')
    expect(url.searchParams.get('busqueda')).toBe('')
  })

  test('codifica correctamente espacios y caracteres especiales', () => {
    const url = new URL(
      crearUrl('/api/libros', {
        genero: 'Ciencia ficción',
      }),
    )

    expect(url.searchParams.get('genero')).toBe('Ciencia ficción')
    expect(url.toString()).toContain('Ciencia+ficci%C3%B3n')
  })
})
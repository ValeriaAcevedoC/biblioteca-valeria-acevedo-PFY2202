import { describe, test, expect, jest, beforeEach } from '@jest/globals'
import { crearGestorPeticiones } from '../../utils/peticionesPendientes'

describe('Gestor de peticiones pendientes', () => {
  let gestor

  beforeEach(() => {
    gestor = crearGestorPeticiones()
  })

  test('ejecuta una consulta correctamente', async () => {
    const consulta = jest.fn().mockResolvedValue(['El hobbit'])

    const resultado = await gestor.ejecutar('libros', consulta)

    expect(resultado).toEqual(['El hobbit'])
    expect(consulta).toHaveBeenCalledTimes(1)
  })

  test('deduplica peticiones simultáneas con la misma clave', async () => {
    const consulta = jest.fn().mockResolvedValue(['El hobbit'])

    const primera = gestor.ejecutar('libros', consulta)
    const segunda = gestor.ejecutar('libros', consulta)

    expect(primera).toBe(segunda)

    await Promise.all([primera, segunda])

    expect(consulta).toHaveBeenCalledTimes(1)
  })

  test('ejecuta independientemente peticiones con claves diferentes', async () => {
    const libros = jest.fn().mockResolvedValue(['El hobbit'])
    const usuarios = jest.fn().mockResolvedValue(['Camila'])

    const resultados = await Promise.all([
      gestor.ejecutar('libros', libros),
      gestor.ejecutar('usuarios', usuarios),
    ])

    expect(resultados).toEqual([
      ['El hobbit'],
      ['Camila'],
    ])

    expect(libros).toHaveBeenCalledTimes(1)
    expect(usuarios).toHaveBeenCalledTimes(1)
  })

  test('permite repetir una consulta después de finalizar', async () => {
    const consulta = jest.fn().mockResolvedValue(['El hobbit'])

    await gestor.ejecutar('libros', consulta)
    await gestor.ejecutar('libros', consulta)

    expect(consulta).toHaveBeenCalledTimes(2)
  })

  test('libera una petición fallida y permite reintentar', async () => {
    const consulta = jest.fn()
      .mockRejectedValueOnce(new Error('Error de conexión'))
      .mockResolvedValueOnce(['El hobbit'])

    await expect(
      gestor.ejecutar('libros', consulta),
    ).rejects.toThrow('Error de conexión')

    await expect(
      gestor.ejecutar('libros', consulta),
    ).resolves.toEqual(['El hobbit'])

    expect(consulta).toHaveBeenCalledTimes(2)
  })
})
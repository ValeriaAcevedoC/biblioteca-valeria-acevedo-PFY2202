import {
  describe,
  test,
  expect,
  jest,
  beforeEach,
  afterEach,
} from '@jest/globals'

import { consultarEstadisticas } from '../../../services/estadisticasService'

describe('Servicio REST de estadísticas', () => {
  let fetchMock

  beforeEach(() => {
    fetchMock = jest.spyOn(globalThis, 'fetch')
  })

  afterEach(() => {
    jest.restoreAllMocks()
  })

  test('consulta correctamente las estadísticas', async () => {
    const estadisticas = {
      totalLibros: 24,
      totalUsuarios: 8,
      ejemplaresDisponibles: 84,
      prestamosActivos: 10,
    }

    fetchMock.mockResolvedValue({
      ok: true,
      status: 200,
      json: jest.fn().mockResolvedValue(estadisticas),
    })

    await expect(
      consultarEstadisticas(),
    ).resolves.toEqual(estadisticas)

    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('/api/estadisticas'),
      expect.any(Object),
    )
  })

  test('propaga los errores HTTP del servidor', async () => {
    fetchMock.mockResolvedValue({
      ok: false,
      status: 500,
    })

    await expect(
      consultarEstadisticas(),
    ).rejects.toMatchObject({
      codigo: 'SERVER_ERROR',
      estado: 500,
    })
  })

  test('maneja los errores de conexión', async () => {
    fetchMock.mockRejectedValue(
      new TypeError('Failed to fetch'),
    )

    await expect(
      consultarEstadisticas(),
    ).rejects.toMatchObject({
      codigo: 'NETWORK_ERROR',
    })
  })

  test('permite enviar opciones adicionales', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      status: 200,
      json: jest.fn().mockResolvedValue({}),
    })

    await consultarEstadisticas({
      headers: {
        Accept: 'application/json',
      },
    })

    expect(fetchMock).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({
        headers: {
          Accept: 'application/json',
        },
      }),
    )
  })
})
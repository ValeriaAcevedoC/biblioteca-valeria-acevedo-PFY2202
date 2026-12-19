import {
  describe,
  test,
  expect,
  jest,
  beforeEach,
  afterEach,
} from '@jest/globals'

import { crearControlPeticion } from '../../../services/http/crearControlPeticion'

describe('Control de peticiones', () => {
  let control

  beforeEach(() => {
    jest.useFakeTimers()
  })

  afterEach(() => {
    control?.limpiar()
    jest.useRealTimers()
  })

  test('inicia con una señal sin cancelar', () => {
    control = crearControlPeticion()

    expect(control.signal.aborted).toBe(false)
    expect(control.esTimeout()).toBe(false)
  })

  test('cancela la petición cuando se agota el tiempo', () => {
    control = crearControlPeticion(undefined, 1000)

    jest.advanceTimersByTime(1000)

    expect(control.signal.aborted).toBe(true)
    expect(control.esTimeout()).toBe(true)
  })

  test('mantiene activa la petición antes del timeout', () => {
    control = crearControlPeticion(undefined, 1000)

    jest.advanceTimersByTime(999)

    expect(control.signal.aborted).toBe(false)
    expect(control.esTimeout()).toBe(false)
  })

  test('utiliza un timeout predeterminado de 8000 ms', () => {
    control = crearControlPeticion()

    jest.advanceTimersByTime(7999)

    expect(control.signal.aborted).toBe(false)

    jest.advanceTimersByTime(1)

    expect(control.signal.aborted).toBe(true)
    expect(control.esTimeout()).toBe(true)
  })

  test('respeta una señal externa previamente cancelada', () => {
    const externo = new AbortController()

    externo.abort()

    control = crearControlPeticion(externo.signal)

    expect(control.signal.aborted).toBe(true)
    expect(control.esTimeout()).toBe(false)
  })

  test('permite cancelar mediante una señal externa', () => {
    const externo = new AbortController()

    control = crearControlPeticion(externo.signal)

    externo.abort()

    expect(control.signal.aborted).toBe(true)
    expect(control.esTimeout()).toBe(false)
  })

  test('elimina el temporizador al limpiar la petición', () => {
    control = crearControlPeticion(undefined, 1000)

    control.limpiar()

    jest.advanceTimersByTime(2000)

    expect(control.signal.aborted).toBe(false)
    expect(control.esTimeout()).toBe(false)
    expect(jest.getTimerCount()).toBe(0)
  })

  test('elimina el listener de la señal externa al limpiar', () => {
    const externo = new AbortController()

    control = crearControlPeticion(externo.signal)

    control.limpiar()
    externo.abort()

    expect(control.signal.aborted).toBe(false)
  })
})
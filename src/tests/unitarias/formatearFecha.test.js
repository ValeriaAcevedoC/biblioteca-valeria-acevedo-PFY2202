import { describe, test, expect } from '@jest/globals'
import { formatearFecha } from '../../utils/formatearFecha'

describe('Formato de fechas', () => {
  test('formatea una fecha al formato chileno', () => {
    expect(formatearFecha('2026-12-05')).toBe('05-12-2026')
  })

  test('mantiene los ceros iniciales del día y mes', () => {
    expect(formatearFecha('2026-01-03')).toBe('03-01-2026')
  })

  test('maneja una fecha vacía', () => {
    expect(formatearFecha('')).toBe('Sin fecha')
  })

  test('maneja una fecha nula', () => {
    expect(formatearFecha(null)).toBe('Sin fecha')
  })

  test('maneja una fecha indefinida', () => {
    expect(formatearFecha(undefined)).toBe('Sin fecha')
  })

  test('maneja una fecha inválida', () => {
    expect(formatearFecha('fecha-incorrecta')).toBe('Fecha inválida')
  })
})
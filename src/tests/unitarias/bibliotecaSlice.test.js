import { describe, test, expect, beforeEach } from '@jest/globals'

import bibliotecaReducer, {
  seleccionarGenero,
  restablecerFiltros,
  seleccionarGeneroActual,
} from '../../store/bibliotecaSlice'

import { crearStore } from '../../store/store'

describe('Estado global de la biblioteca', () => {
  let store

  beforeEach(() => {
    store = crearStore()
  })

  test('inicia con el género Todos', () => {
    expect(store.getState().biblioteca).toEqual({
      generoSeleccionado: 'Todos',
    })
  })

  test.each([
    'Fantasía',
    'Romance',
    'Misterio',
    'Ciencia ficción',
  ])('permite seleccionar el género %s', (genero) => {
    store.dispatch(seleccionarGenero(genero))

    expect(
      seleccionarGeneroActual(store.getState()),
    ).toBe(genero)
  })

  test('permite cambiar entre géneros literarios', () => {
    store.dispatch(seleccionarGenero('Fantasía'))
    store.dispatch(seleccionarGenero('Misterio'))

    expect(
      seleccionarGeneroActual(store.getState()),
    ).toBe('Misterio')
  })

  test('permite seleccionar nuevamente Todos', () => {
    store.dispatch(seleccionarGenero('Romance'))
    store.dispatch(seleccionarGenero('Todos'))

    expect(
      seleccionarGeneroActual(store.getState()),
    ).toBe('Todos')
  })

  test('restablece los filtros al estado inicial', () => {
    store.dispatch(seleccionarGenero('Ciencia ficción'))
    store.dispatch(restablecerFiltros())

    expect(
      seleccionarGeneroActual(store.getState()),
    ).toBe('Todos')
  })

  test('conserva el estado ante acciones desconocidas', () => {
    const estado = {
      generoSeleccionado: 'Fantasía',
    }

    const resultado = bibliotecaReducer(estado, {
      type: 'accion/desconocida',
    })

    expect(resultado).toEqual(estado)
  })

  test('permite crear una store con estado precargado', () => {
    const storePersonalizada = crearStore({
      biblioteca: {
        generoSeleccionado: 'Romance',
      },
    })

    expect(
      seleccionarGeneroActual(storePersonalizada.getState()),
    ).toBe('Romance')
  })

  test('mantiene aislados los estados de distintas stores', () => {
    const otraStore = crearStore()

    store.dispatch(seleccionarGenero('Misterio'))

    expect(
      seleccionarGeneroActual(store.getState()),
    ).toBe('Misterio')

    expect(
      seleccionarGeneroActual(otraStore.getState()),
    ).toBe('Todos')
  })
})
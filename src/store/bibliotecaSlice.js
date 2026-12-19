import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  generoSeleccionado: 'Todos',
}

const bibliotecaSlice = createSlice({
  name: 'biblioteca',
  initialState,

  reducers: {
    seleccionarGenero(state, action) {
      state.generoSeleccionado = action.payload
    },

    restablecerFiltros(state) {
      state.generoSeleccionado = 'Todos'
    },
  },
})

export const {
  seleccionarGenero,
  restablecerFiltros,
} = bibliotecaSlice.actions

export const seleccionarGeneroActual = (state) =>
  state.biblioteca.generoSeleccionado

export default bibliotecaSlice.reducer
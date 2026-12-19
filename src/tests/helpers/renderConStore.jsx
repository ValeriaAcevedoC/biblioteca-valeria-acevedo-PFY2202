import { render, renderHook } from '@testing-library/react'
import { Provider } from 'react-redux'
import { crearStore } from '../../store/store'

export function crearEntornoRedux(preloadedState) {
  const store = crearStore(preloadedState)

  function Wrapper({ children }) {
    return (
      <Provider store={store}>
        {children}
      </Provider>
    )
  }

  return {
    store,
    Wrapper,
  }
}

export function renderConStore(componente, opciones = {}) {
  const { preloadedState, ...resto } = opciones

  const { store, Wrapper } =
    crearEntornoRedux(preloadedState)

  return {
    store,
    ...render(componente, {
      ...resto,
      wrapper: Wrapper,
    }),
  }
}

export function renderHookConStore(hook, opciones = {}) {
  const { preloadedState, ...resto } = opciones

  const { store, Wrapper } =
    crearEntornoRedux(preloadedState)

  return {
    store,
    ...renderHook(hook, {
      ...resto,
      wrapper: Wrapper,
    }),
  }
}
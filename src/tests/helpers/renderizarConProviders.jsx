import { render } from '@testing-library/react'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router'
import { crearStore } from '../../store/store'

export function renderizarConProviders(
  componente,
  opciones = {},
) {
  const {
    ruta = '/',
    preloadedState,
    store = crearStore(preloadedState),
    ...opcionesRender
  } = opciones

  function Wrapper({ children }) {
    return (
      <Provider store={store}>
        <MemoryRouter initialEntries={[ruta]}>
          {children}
        </MemoryRouter>
      </Provider>
    )
  }

  return {
    store,
    ...render(componente, {
      wrapper: Wrapper,
      ...opcionesRender,
    }),
  }
}
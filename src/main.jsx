import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { HashRouter } from 'react-router'
import { store } from './store/store'
import { iniciarMocks } from './mocks/iniciarMocks'
import App from './App.jsx'
import './index.css'

async function iniciarAplicacion() {
  await iniciarMocks()

  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <Provider store={store}>
        <HashRouter>
          <App />
        </HashRouter>
      </Provider>
    </StrictMode>,
  )
}

iniciarAplicacion().catch((error) => {
  console.error('Error al iniciar la aplicación:', error)

  document.getElementById('root').textContent =
    'No fue posible iniciar la biblioteca. Recarga la página.'
})
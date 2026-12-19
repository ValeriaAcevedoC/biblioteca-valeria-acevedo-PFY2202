import { describe, test, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'

import {
  MemoryRouter,
  Routes,
  Route,
} from 'react-router'

import Layout from '../../../components/Layout'

function renderLayout() {
  return render(
    <MemoryRouter initialEntries={['/']}>
      <Routes>
        <Route element={<Layout />}>
          <Route
            index
            element={<h1>Página de prueba</h1>}
          />
        </Route>
      </Routes>
    </MemoryRouter>,
  )
}

describe('Componente Layout', () => {
  test('renderiza la barra de navegación', () => {
    renderLayout()

    expect(
      screen.getByRole('navigation', {
        name: 'Navegación principal',
      }),
    ).toBeInTheDocument()
  })

  test('renderiza el contenido principal', () => {
    renderLayout()

    expect(
      screen.getByRole('main'),
    ).toBeInTheDocument()
  })

  test('renderiza el contenido de la ruta hija mediante Outlet', () => {
    renderLayout()

    expect(
      screen.getByRole('heading', {
        name: 'Página de prueba',
      }),
    ).toBeInTheDocument()
  })

  test('renderiza el pie de página', () => {
    renderLayout()

    expect(
      screen.getByRole('contentinfo'),
    ).toBeInTheDocument()
  })
})
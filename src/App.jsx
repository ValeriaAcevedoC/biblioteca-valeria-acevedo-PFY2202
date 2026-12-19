import { Routes, Route } from 'react-router'
import Layout from './components/Layout'
import Inicio from './pages/Inicio'
import Libros from './pages/Libros'
import DetalleLibro from './pages/DetalleLibro'
import Usuarios from './pages/Usuarios'
import DetalleUsuario from './pages/DetalleUsuario'
import NoEncontrado from './pages/NoEncontrado'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Inicio />} />

        <Route path="libros" element={<Libros />} />

        <Route
          path="libros/:id"
          element={<DetalleLibro />}
        />

        <Route path="usuarios" element={<Usuarios />} />

        <Route
          path="usuarios/:id"
          element={<DetalleUsuario />}
        />

        <Route path="*" element={<NoEncontrado />} />
      </Route>
    </Routes>
  )
}

export default App
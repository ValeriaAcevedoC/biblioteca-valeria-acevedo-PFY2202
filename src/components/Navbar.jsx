import { BookOpen, Home, LibraryBig, Users } from 'lucide-react'
import { Link, NavLink } from 'react-router'

const enlaces = [
  { ruta: '/', nombre: 'Inicio', icono: Home },
  { ruta: '/libros', nombre: 'Libros', icono: LibraryBig },
  { ruta: '/usuarios', nombre: 'Usuarios', icono: Users },
]

function Navbar() {
  return (
    <header className="bg-biblioteca-oscuro text-white shadow-md">
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex max-w-7xl flex-col items-center
          justify-between gap-4 px-6 py-5 md:flex-row"
      >
        <Link to="/" className="flex items-center gap-3">
          <BookOpen size={32} aria-hidden="true" />

          <div>
            <span className="block text-xl font-bold">
              Lecturas para Todos
            </span>

            <span className="text-xs text-biblioteca-dorado">
              Biblioteca digital
            </span>
          </div>
        </Link>

        <div className="flex flex-wrap justify-center gap-2">
          {enlaces.map(({ ruta, nombre, icono: Icono }) => (
            <NavLink
              key={ruta}
              to={ruta}
              end={ruta === '/'}
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-lg px-4 py-2
                transition-colors ${
                  isActive
                    ? 'bg-biblioteca-dorado text-biblioteca-oscuro font-semibold'
                    : 'text-white hover:bg-white/10'
                }`
              }
            >
              <Icono size={18} aria-hidden="true" />
              {nombre}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  )
}

export default Navbar
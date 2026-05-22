import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Inicio', icon: '🏠' },
  { to: '/gallery', label: 'Galería', icon: '🖼️' },
  { to: '/cv', label: 'CV', icon: '📄' },
  { to: '/about', label: 'About', icon: 'ℹ️' },
]

function Navbar() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-gray-200 bg-white md:static md:border-t-0 md:border-b">
      <ul className="mx-auto flex max-w-lg justify-around md:max-w-2xl">
        {links.map(({ to, label, icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 px-4 py-2 text-xs transition-colors md:flex-row md:gap-1 md:px-6 md:py-3 md:text-sm ${
                  isActive
                    ? 'text-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`
              }
            >
              <span className="text-lg md:text-base">{icon}</span>
              <span>{label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navbar

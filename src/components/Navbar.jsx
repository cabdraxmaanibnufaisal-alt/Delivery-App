import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

export function Navbar() {
  const { user, signOut } = useAuth()
  const { count } = useCart()
  const navigate = useNavigate()

  const linkClass = ({ isActive }) =>
    `px-2 py-3 ${isActive ? 'text-orange-700 underline underline-offset-4' : 'text-stone-600'}`

  async function handleSignOut() {
    await signOut()
    navigate('/')
  }

  return (
    <nav className="sticky top-0 z-10 flex items-center justify-between border-b border-orange-100 bg-white/80 px-3 py-1 text-sm font-semibold backdrop-blur">
      <Link to="/" aria-label="Gaarsiin Home" className="flex flex-none items-center gap-2">
        <svg width="32" height="32" viewBox="0 0 48 48" role="img" aria-hidden="true">
          <rect width="48" height="48" rx="12" fill="#C8431D" />
          <path
            d="M24 10c-6.1 0-11 4.8-11 10.8C13 29 24 39 24 39s11-10 11-18.2C35 14.8 30.1 10 24 10z"
            fill="#fff"
          />
          <circle cx="24" cy="21" r="4.5" fill="#C8431D" />
        </svg>
        <span className="hidden text-lg font-extrabold tracking-tight text-stone-900 sm:inline">
          Gaarsiin
        </span>
      </Link>

      <div className="flex items-center">
        <NavLink to="/" end className={linkClass}>
          Home
        </NavLink>
        <NavLink to="/cart" className={linkClass}>
          Cart ({count})
        </NavLink>
        <NavLink to="/profile" className={linkClass}>
          {user ? 'Profile' : 'Gal'}
        </NavLink>
        {user && (
          <button onClick={handleSignOut} className="px-2 py-3 text-red-700">
            Ka bax
          </button>
        )}
      </div>
    </nav>
  )
}
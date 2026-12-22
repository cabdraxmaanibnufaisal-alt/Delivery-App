import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  MdPerson,
  MdShoppingBag,
  MdStore,
  MdRestaurantMenu,
  MdAssignment,
  MdLogout,
} from 'react-icons/md'
import { useAuth } from '../context/AuthContext'

const linkClass = ({ isActive }) =>
  `flex items-center gap-2 whitespace-nowrap rounded-xl px-3 py-2.5 text-sm font-semibold ${
    isActive ? 'bg-orange-100 text-orange-800' : 'text-stone-600 hover:bg-orange-50'
  }`

export default function DashboardLayout() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const isAdmin = user?.email === import.meta.env.VITE_ADMIN_EMAIL

  async function handleSignOut() {
    await signOut()
    navigate('/')
  }

  return (
    <div className="flex flex-col md:min-h-[calc(100vh-4rem)] md:flex-row">
     <aside className="border-b border-orange-100 bg-white/80 backdrop-blur md:w-60 md:flex-none md:border-b-0 md:border-r">
        <nav className="flex gap-1 overflow-x-auto p-2 md:flex-col md:overflow-visible md:p-4">
          <NavLink to="/profile" end className={linkClass}>
            <MdPerson size={20} aria-hidden="true" />
            Profile
          </NavLink>
          <NavLink to="/profile/orders" className={linkClass}>
            <MdShoppingBag size={20} aria-hidden="true" />
            Dalabyadayda
          </NavLink>

          {isAdmin && (
            <>
              <p className="mt-4 hidden px-3 text-xs font-semibold uppercase text-stone-500 md:block">
                Admin
              </p>
              <NavLink to="/profile/admin/restaurants" className={linkClass}>
                <MdStore size={20} aria-hidden="true" />
                Maqaayadaha
              </NavLink>
              <NavLink to="/profile/admin/menu" className={linkClass}>
                <MdRestaurantMenu size={20} aria-hidden="true" />
                Menu
              </NavLink>
              <NavLink to="/profile/admin/orders" className={linkClass}>
                <MdAssignment size={20} aria-hidden="true" />
                Dalabyada
              </NavLink>
            </>
          )}

          <button
            onClick={handleSignOut}
            className="flex items-center gap-2 whitespace-nowrap rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-red-700 hover:bg-red-50 md:mt-6"
          >
            <MdLogout size={20} aria-hidden="true" />
            Ka bax
          </button>
        </nav>
      </aside>

      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}
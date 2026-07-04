import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, ShoppingBag, UtensilsCrossed, LogOut, ChevronRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const links = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/orders', label: 'Orders', icon: ShoppingBag },
  { to: '/admin/menu', label: 'Menu & Inventory', icon: UtensilsCrossed },
]

export default function AdminLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/login') }

  return (
    <div className="min-h-screen flex bg-charcoal-900 font-body">
      <aside className="w-64 flex-shrink-0 flex flex-col bg-charcoal-800 border-r border-charcoal-700">
        <div className="px-6 py-8 border-b border-charcoal-700">
          <div className="flex items-center gap-2">
            <span className="font-display text-2xl font-bold text-white">Nour</span>
            <span className="text-gold-500 text-sm">نور</span>
          </div>
          <p className="text-xs text-gold-500 mt-1 font-medium tracking-widest uppercase">Admin Panel</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'text-gold-400 bg-charcoal-700'
                    : 'text-charcoal-300 hover:text-white hover:bg-charcoal-700'
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-charcoal-700">
          <div className="flex items-center gap-3 px-4 py-3 mb-2">
            <div className="w-8 h-8 rounded-full bg-gold-500 flex items-center justify-center text-white text-sm font-semibold">
              {user?.name?.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{user?.name}</p>
              <p className="text-xs text-charcoal-400 truncate">{user?.email}</p>
            </div>
          </div>
          <button onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm text-charcoal-300 hover:text-red-400 hover:bg-charcoal-700 transition-all duration-200">
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-charcoal-800 border-b border-charcoal-700 px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-charcoal-400 text-sm">
            <span>Nour</span><ChevronRight size={14} /><span className="text-white">Admin</span>
          </div>
          <span className="text-sm text-charcoal-400">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
        </header>
        <main className="flex-1 overflow-auto p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

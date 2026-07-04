import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { ShoppingCart, Menu, X, ChevronDown, LogOut, Settings, Info } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth()
  const { itemCount } = useCart()
  const navigate = useNavigate()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [userOpen, setUserOpen] = useState(false)

  const handleLogout = () => { logout(); navigate('/'); setUserOpen(false) }
  const isActive = (path) => location.pathname === path

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-charcoal-100 shadow-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <span className="font-display text-2xl font-bold text-charcoal-900">Nour</span>
            <span className="hidden sm:block text-xs text-gold-600 font-medium tracking-wide">نور</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {[{ to: '/', label: 'Home' }, { to: '/menu', label: 'Menu' }, { to: '/about', label: 'About Project' }].map(({ to, label }) => (
              <Link key={to} to={to}
                className={`text-sm font-medium transition-colors ${isActive(to) ? 'text-gold-600' : 'text-charcoal-600 hover:text-charcoal-900'}`}>
                {label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {isAuthenticated && user?.role === 'customer' && (
              <Link to="/cart" className="relative p-2 rounded-xl text-charcoal-600 hover:bg-charcoal-50 transition-colors">
                <ShoppingCart size={22} />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-gold-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {itemCount > 9 ? '9+' : itemCount}
                  </span>
                )}
              </Link>
            )}

            {isAuthenticated ? (
              <div className="relative">
                <button onClick={() => setUserOpen(!userOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-charcoal-700 hover:bg-charcoal-50 transition-colors">
                  <div className="w-7 h-7 rounded-full bg-gold-500 flex items-center justify-center text-white text-xs font-bold">
                    {user?.name?.charAt(0)?.toUpperCase()}
                  </div>
                  <span className="hidden sm:block max-w-[100px] truncate">{user?.name?.split(' ')[0]}</span>
                  <ChevronDown size={14} className={`transition-transform ${userOpen ? 'rotate-180' : ''}`} />
                </button>
                {userOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setUserOpen(false)} />
                    <div className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-elevated border border-charcoal-100 z-20 overflow-hidden">
                      <div className="px-4 py-3 border-b border-charcoal-50">
                        <p className="text-sm font-semibold text-charcoal-900">{user?.name}</p>
                        <p className="text-xs text-charcoal-400 truncate">{user?.email}</p>
                      </div>
                      {user?.role === 'customer' && (
                        <Link to="/profile" onClick={() => setUserOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 text-sm text-charcoal-700 hover:bg-charcoal-50 transition-colors">
                          <Settings size={15} />Account Settings
                        </Link>
                      )}
                      {user?.role === 'admin' && (
                        <Link to="/admin" onClick={() => setUserOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 text-sm text-charcoal-700 hover:bg-charcoal-50 transition-colors">
                          <Settings size={15} />Admin Panel
                        </Link>
                      )}
                      {user?.role === 'kitchen' && (
                        <Link to="/kitchen" onClick={() => setUserOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 text-sm text-charcoal-700 hover:bg-charcoal-50 transition-colors">
                          <Settings size={15} />Kitchen Display
                        </Link>
                      )}
                      <button onClick={handleLogout}
                        className="flex items-center gap-3 w-full px-4 py-3 text-sm text-red-500 hover:bg-red-50 transition-colors border-t border-charcoal-50">
                        <LogOut size={15} />Sign Out
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="px-4 py-2 text-sm font-medium text-charcoal-700 hover:text-charcoal-900 transition-colors">
                  Sign In
                </Link>
                <Link to="/register"
                  className="px-4 py-2 text-sm font-medium bg-charcoal-900 text-white rounded-xl hover:bg-charcoal-700 transition-colors">
                  Get Started
                </Link>
              </div>
            )}

            <button className="md:hidden p-2 rounded-xl text-charcoal-600 hover:bg-charcoal-50 transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-charcoal-100 py-4 space-y-1">
            {[{ to: '/', label: 'Home' }, { to: '/menu', label: 'Menu' }, { to: '/about', label: 'About Project' }].map(({ to, label }) => (
              <Link key={to} to={to} onClick={() => setMenuOpen(false)}
                className="block px-4 py-3 text-sm font-medium text-charcoal-700 hover:bg-charcoal-50 rounded-xl transition-colors">
                {label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}

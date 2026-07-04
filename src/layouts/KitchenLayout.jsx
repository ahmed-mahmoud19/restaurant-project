import { Outlet, useNavigate } from 'react-router-dom'
import { LogOut, ChefHat } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function KitchenLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const handleLogout = () => { logout(); navigate('/login') }

  return (
    <div className="min-h-screen flex flex-col bg-slate-900 font-body">
      <header className="bg-slate-800 border-b border-slate-700 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/20 flex items-center justify-center">
            <ChefHat size={20} className="text-emerald-400" />
          </div>
          <div>
            <span className="font-display text-xl font-semibold text-white">Kitchen Display</span>
            <p className="text-xs text-slate-400">Nour Restaurant · نور</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-sm text-slate-300">Live</span>
          </div>
          <div className="text-sm text-slate-400 font-medium">{user?.name}</div>
          <button onClick={handleLogout}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-slate-400 hover:text-white hover:bg-slate-700 transition-colors">
            <LogOut size={16} />
          </button>
        </div>
      </header>
      <main className="flex-1 overflow-auto p-6">
        <Outlet />
      </main>
    </div>
  )
}

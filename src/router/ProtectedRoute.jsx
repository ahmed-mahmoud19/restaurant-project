import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Spinner from '../components/Spinner'

export default function ProtectedRoute({ children, roles = [] }) {
  const { isAuthenticated, isLoading, user } = useAuth()
  const location = useLocation()

  if (isLoading) return <div className="min-h-screen flex items-center justify-center bg-cream"><Spinner size="lg" /></div>

  if (!isAuthenticated) return <Navigate to="/login" state={{ from: location }} replace />

  if (roles.length > 0 && !roles.includes(user?.role)) {
    if (user?.role === 'admin') return <Navigate to="/admin" replace />
    if (user?.role === 'kitchen') return <Navigate to="/kitchen" replace />
    return <Navigate to="/" replace />
  }

  return children
}

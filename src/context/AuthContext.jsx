import { createContext, useContext, useReducer, useEffect } from 'react'

const AuthContext = createContext(null)

const init = { user: null, token: null, isAuthenticated: false, isLoading: true }

function reducer(state, action) {
  switch (action.type) {
    case 'BOOT':
      return { ...state, user: action.user, token: action.token, isAuthenticated: !!action.token, isLoading: false }
    case 'LOGIN':
      return { ...state, user: action.user, token: action.token, isAuthenticated: true }
    case 'LOGOUT':
      return { ...init, isLoading: false }
    case 'UPDATE':
      return { ...state, user: { ...state.user, ...action.data } }
    default:
      return state
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, init)

  useEffect(() => {
    const token = localStorage.getItem('rms_token')
    const raw = localStorage.getItem('rms_user')
    dispatch({ type: 'BOOT', token, user: raw ? JSON.parse(raw) : null })
  }, [])

  const login = async (email, password) => {
    const users = JSON.parse(localStorage.getItem('rms_users') || '[]')
    const match = users.find(u => u.email === email && u.password === password)
    if (!match) throw new Error('Invalid email or password')
    const token = btoa(email + ':' + Date.now())
    const { password: _, ...safe } = match
    localStorage.setItem('rms_token', token)
    localStorage.setItem('rms_user', JSON.stringify(safe))
    dispatch({ type: 'LOGIN', user: safe, token })
    return safe
  }

  const register = async ({ name, email, password, phone = '' }) => {
    const users = JSON.parse(localStorage.getItem('rms_users') || '[]')
    if (users.find(u => u.email === email)) throw new Error('Email already registered')
    const newUser = {
      id: crypto.randomUUID(), name, email, password, phone,
      role: 'customer', address: '', createdAt: new Date().toISOString(),
    }
    users.push(newUser)
    localStorage.setItem('rms_users', JSON.stringify(users))
    const token = btoa(email + ':' + Date.now())
    const { password: _, ...safe } = newUser
    localStorage.setItem('rms_token', token)
    localStorage.setItem('rms_user', JSON.stringify(safe))
    dispatch({ type: 'LOGIN', user: safe, token })
    return safe
  }

  const logout = () => {
    localStorage.removeItem('rms_token')
    localStorage.removeItem('rms_user')
    dispatch({ type: 'LOGOUT' })
  }

  const updateProfile = (data) => {
    const updated = { ...state.user, ...data }
    localStorage.setItem('rms_user', JSON.stringify(updated))
    const users = JSON.parse(localStorage.getItem('rms_users') || '[]')
    const idx = users.findIndex(u => u.id === state.user.id)
    if (idx !== -1) { users[idx] = { ...users[idx], ...data }; localStorage.setItem('rms_users', JSON.stringify(users)) }
    dispatch({ type: 'UPDATE', data })
  }

  return (
    <AuthContext.Provider value={{ ...state, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

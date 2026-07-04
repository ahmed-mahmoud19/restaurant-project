import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Eye, EyeOff, ArrowRight } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { getRoleRedirect } from '../../utils/auth'
import Input from '../../components/Input'
import Button from '../../components/Button'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || null

  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [showPw, setShowPw] = useState(false)
  const [globalError, setGlobalError] = useState('')

  const validate = () => {
    const e = {}
    if (!form.email) e.email = 'Email is required'
    if (!form.password) e.password = 'Password is required'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const e2 = validate()
    if (Object.keys(e2).length) { setErrors(e2); return }
    setLoading(true)
    setGlobalError('')
    try {
      const user = await login(form.email, form.password)
      const dest = from || getRoleRedirect(user.role)
      navigate(dest, { replace: true })
    } catch (err) {
      setGlobalError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const setField = (k, v) => { setForm(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: '' })); setGlobalError('') }

  return (
    <div className="min-h-screen bg-cream flex page-enter">
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=85"
          alt="Restaurant ambiance" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal-900/80 to-charcoal-900/40" />
        <div className="relative z-10 flex flex-col justify-between p-12 h-full">
          <Link to="/" className="flex items-center gap-2">
            <span className="font-display text-3xl font-bold text-white">Nour</span>
            <span className="text-gold-400 text-lg">نور</span>
          </Link>
          <div>
            <blockquote className="font-display text-3xl text-white italic leading-snug">
              "The art of dining is the first of all arts."
            </blockquote>
            <p className="text-gold-300 text-sm mt-4 font-medium">— Escoffier</p>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="mb-10">
            <Link to="/" className="flex items-center gap-2 lg:hidden mb-8">
              <span className="font-display text-2xl font-bold text-charcoal-900">Nour</span>
              <span className="text-gold-500">نور</span>
            </Link>
            <h1 className="font-display text-4xl font-bold text-charcoal-900">Welcome back</h1>
            <p className="text-charcoal-500 text-sm mt-2">Sign in to your account to continue</p>
          </div>

          <div className="bg-ivory/60 rounded-2xl p-5 mb-6 border border-gold-200">
            <p className="text-xs font-semibold text-charcoal-600 mb-2 uppercase tracking-wider">Demo Credentials</p>
            <div className="grid grid-cols-3 gap-2 text-xs text-charcoal-500">
              <div><span className="font-medium text-charcoal-700">Customer</span><br />customer@nour.eg<br />customer123</div>
              <div><span className="font-medium text-charcoal-700">Admin</span><br />admin@nour.eg<br />admin123</div>
              <div><span className="font-medium text-charcoal-700">Kitchen</span><br />kitchen@nour.eg<br />kitchen123</div>
            </div>
          </div>

          {globalError && (
            <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600 font-medium">
              {globalError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Email address" type="email" placeholder="you@example.com"
              value={form.email} onChange={e => setField('email', e.target.value)} error={errors.email} />
            <div className="relative">
              <Input label="Password" type={showPw ? 'text' : 'password'} placeholder="Your password"
                value={form.password} onChange={e => setField('password', e.target.value)} error={errors.password} />
              <button type="button" onClick={() => setShowPw(!showPw)}
                className="absolute right-3 top-9 text-charcoal-400 hover:text-charcoal-600 transition-colors">
                {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <div className="flex justify-end">
              <Link to="/forgot-password" className="text-xs text-gold-600 hover:text-gold-700 font-medium transition-colors">
                Forgot password?
              </Link>
            </div>
            <Button type="submit" size="lg" loading={loading} className="w-full">
              Sign In <ArrowRight size={16} />
            </Button>
          </form>

          <p className="text-center text-sm text-charcoal-500 mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-gold-600 hover:text-gold-700 font-medium">Create one</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

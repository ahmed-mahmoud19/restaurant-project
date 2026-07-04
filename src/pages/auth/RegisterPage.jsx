import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, ArrowRight, Check } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { validateEmail, validatePassword } from '../../utils/validators'
import Input from '../../components/Input'
import Button from '../../components/Button'

export default function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', phone: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [showPw, setShowPw] = useState(false)
  const [globalError, setGlobalError] = useState('')

  const strength = (() => {
    const pw = form.password
    if (!pw) return 0
    let score = 0
    if (pw.length >= 8) score++
    if (/[A-Z]/.test(pw)) score++
    if (/[0-9]/.test(pw)) score++
    if (/[^A-Za-z0-9]/.test(pw)) score++
    return score
  })()

  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong'][strength]
  const strengthColor = ['', 'bg-red-400', 'bg-amber-400', 'bg-blue-400', 'bg-emerald-500'][strength]

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Full name is required'
    if (!validateEmail(form.email)) e.email = 'Valid email is required'
    const pwErr = validatePassword(form.password)
    if (pwErr) e.password = pwErr
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match'
    return e
  }

  const handleSubmit = async (ev) => {
    ev.preventDefault()
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    setLoading(true)
    setGlobalError('')
    try {
      await register({ name: form.name, email: form.email, password: form.password, phone: form.phone })
      navigate('/')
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
        <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&q=85"
          alt="Fine dining" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal-900/75 to-charcoal-900/40" />
        <div className="relative z-10 flex flex-col justify-between p-12 h-full">
          <Link to="/" className="font-display text-3xl font-bold text-white">Lumière</Link>
          <div className="space-y-4">
            {['Free delivery on your first order', 'Exclusive member-only offers', 'Real-time order tracking'].map(f => (
              <div key={f} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-gold-500 flex items-center justify-center flex-shrink-0">
                  <Check size={12} className="text-white" />
                </div>
                <span className="text-white text-sm">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-6 py-12 overflow-y-auto">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <Link to="/" className="font-display text-2xl font-bold text-charcoal-900 lg:hidden block mb-8">Lumière</Link>
            <h1 className="font-display text-4xl font-bold text-charcoal-900">Create account</h1>
            <p className="text-charcoal-500 text-sm mt-2">Join Lumière for exclusive dining experiences</p>
          </div>

          {globalError && (
            <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600 font-medium">
              {globalError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Full name" type="text" placeholder="Your full name"
              value={form.name} onChange={e => setField('name', e.target.value)} error={errors.name} />
            <Input label="Email address" type="email" placeholder="you@example.com"
              value={form.email} onChange={e => setField('email', e.target.value)} error={errors.email} />
            <Input label="Phone (optional)" type="tel" placeholder="+1 (555) 000-0000"
              value={form.phone} onChange={e => setField('phone', e.target.value)} />
            <div>
              <div className="relative">
                <Input label="Password" type={showPw ? 'text' : 'password'} placeholder="Min. 6 characters"
                  value={form.password} onChange={e => setField('password', e.target.value)} error={errors.password} />
                <button type="button" onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-9 text-charcoal-400 hover:text-charcoal-600">
                  {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {form.password && (
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex gap-1 flex-1">
                    {[1,2,3,4].map(i => (
                      <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-300 ${i <= strength ? strengthColor : 'bg-charcoal-100'}`} />
                    ))}
                  </div>
                  <span className={`text-xs font-medium ${['','text-red-500','text-amber-500','text-blue-500','text-emerald-600'][strength]}`}>
                    {strengthLabel}
                  </span>
                </div>
              )}
            </div>
            <Input label="Confirm password" type={showPw ? 'text' : 'password'} placeholder="Repeat your password"
              value={form.confirm} onChange={e => setField('confirm', e.target.value)} error={errors.confirm} />
            <Button type="submit" size="lg" loading={loading} className="w-full mt-2">
              Create Account <ArrowRight size={16} />
            </Button>
          </form>

          <p className="text-center text-sm text-charcoal-500 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-gold-600 hover:text-gold-700 font-medium">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

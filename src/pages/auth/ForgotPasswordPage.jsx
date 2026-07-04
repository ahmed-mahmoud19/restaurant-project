import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react'
import { validateEmail } from '../../utils/validators'
import Input from '../../components/Input'
import Button from '../../components/Button'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateEmail(email)) { setError('Please enter a valid email address'); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    setSent(true)
  }

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4 page-enter">
      <div className="w-full max-w-md">
        <Link to="/login" className="inline-flex items-center gap-2 text-sm text-charcoal-500 hover:text-charcoal-800 mb-8 transition-colors">
          <ArrowLeft size={16} />Back to sign in
        </Link>

        {!sent ? (
          <div className="bg-white rounded-2xl shadow-elegant p-8">
            <div className="w-12 h-12 rounded-2xl bg-gold-50 flex items-center justify-center mb-6">
              <Mail size={24} className="text-gold-500" />
            </div>
            <h1 className="font-display text-3xl font-bold text-charcoal-900 mb-2">Reset password</h1>
            <p className="text-sm text-charcoal-500 mb-8">Enter your email and we'll send you a reset link.</p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input label="Email address" type="email" placeholder="you@example.com"
                value={email} onChange={e => { setEmail(e.target.value); setError('') }} error={error} />
              <Button type="submit" size="lg" loading={loading} className="w-full">
                Send Reset Link
              </Button>
            </form>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-elegant p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 size={32} className="text-emerald-500" />
            </div>
            <h2 className="font-display text-2xl font-bold text-charcoal-900 mb-2">Check your inbox</h2>
            <p className="text-sm text-charcoal-500 mb-2">We sent a password reset link to</p>
            <p className="text-sm font-semibold text-charcoal-800 mb-8">{email}</p>
            <Link to="/login">
              <Button variant="outline" size="lg" className="w-full">Back to Sign In</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

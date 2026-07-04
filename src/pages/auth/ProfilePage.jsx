import { useState } from 'react'
import { User, Lock, ShoppingBag, ChevronRight, CheckCircle2 } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useOrders } from '../../context/OrderContext'
import { validatePassword, validatePhone } from '../../utils/validators'
import { formatCurrency, formatDateShort } from '../../utils/formatters'
import Input from '../../components/Input'
import Button from '../../components/Button'
import Badge from '../../components/Badge'

export default function ProfilePage() {
  const { user, updateProfile } = useAuth()
  const { orders } = useOrders()
  const myOrders = orders.filter(o => o.customerId === user?.id)

  const [tab, setTab] = useState('profile')
  const [profileForm, setProfileForm] = useState({ name: user?.name || '', phone: user?.phone || '', address: user?.address || '' })
  const [profileErrors, setProfileErrors] = useState({})
  const [profileSaved, setProfileSaved] = useState(false)

  const [pwForm, setPwForm] = useState({ current: '', next: '', confirm: '' })
  const [pwErrors, setPwErrors] = useState({})
  const [pwSaved, setPwSaved] = useState(false)

  const saveProfile = (e) => {
    e.preventDefault()
    const errs = {}
    if (!profileForm.name.trim()) errs.name = 'Name is required'
    if (profileForm.phone) { const pe = validatePhone(profileForm.phone); if (pe) errs.phone = pe }
    if (Object.keys(errs).length) { setProfileErrors(errs); return }
    updateProfile(profileForm)
    setProfileSaved(true)
    setTimeout(() => setProfileSaved(false), 3000)
  }

  const savePassword = (e) => {
    e.preventDefault()
    const errs = {}
    if (!pwForm.current) errs.current = 'Current password required'
    const pe = validatePassword(pwForm.next)
    if (pe) errs.next = pe
    if (pwForm.next !== pwForm.confirm) errs.confirm = 'Passwords do not match'
    if (Object.keys(errs).length) { setPwErrors(errs); return }
    setPwSaved(true)
    setPwForm({ current: '', next: '', confirm: '' })
    setTimeout(() => setPwSaved(false), 3000)
  }

  const TABS = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'password', label: 'Password', icon: Lock },
    { id: 'orders', label: 'My Orders', icon: ShoppingBag },
  ]

  return (
    <div className="min-h-screen bg-cream page-enter">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="font-display text-4xl font-bold text-charcoal-900">Account Settings</h1>
          <p className="text-charcoal-500 text-sm mt-1">Manage your profile and preferences</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          <aside className="lg:w-56">
            <div className="bg-white rounded-2xl shadow-card overflow-hidden">
              <div className="px-5 py-6 border-b border-charcoal-50 text-center">
                <div className="w-16 h-16 rounded-full bg-gold-500 flex items-center justify-center text-white text-2xl font-bold mx-auto mb-3">
                  {user?.name?.charAt(0)?.toUpperCase()}
                </div>
                <p className="font-semibold text-charcoal-900 text-sm">{user?.name}</p>
                <p className="text-xs text-charcoal-400 mt-0.5 truncate">{user?.email}</p>
              </div>
              <nav className="p-2">
                {TABS.map(({ id, label, icon: Icon }) => (
                  <button key={id} onClick={() => setTab(id)}
                    className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      tab === id ? 'bg-gold-50 text-gold-700' : 'text-charcoal-600 hover:bg-charcoal-50'
                    }`}>
                    <Icon size={16} />{label}
                    <ChevronRight size={14} className="ml-auto" />
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          <div className="flex-1">
            {tab === 'profile' && (
              <div className="bg-white rounded-2xl shadow-card p-8">
                <h2 className="font-display text-2xl font-semibold text-charcoal-900 mb-6">Personal Information</h2>
                {profileSaved && (
                  <div className="flex items-center gap-2 px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-xl text-sm text-emerald-700 font-medium mb-5">
                    <CheckCircle2 size={16} />Profile updated successfully
                  </div>
                )}
                <form onSubmit={saveProfile} className="space-y-4">
                  <Input label="Full name" value={profileForm.name}
                    onChange={e => setProfileForm(f => ({ ...f, name: e.target.value }))} error={profileErrors.name} />
                  <Input label="Email address" value={user?.email} disabled
                    helper="Email cannot be changed" />
                  <Input label="Phone number" type="tel" value={profileForm.phone}
                    onChange={e => setProfileForm(f => ({ ...f, phone: e.target.value }))} error={profileErrors.phone} />
                  <Input label="Delivery address" value={profileForm.address}
                    onChange={e => setProfileForm(f => ({ ...f, address: e.target.value }))}
                    placeholder="123 Main St, City, State ZIP" />
                  <Button type="submit" size="md">Save Changes</Button>
                </form>
              </div>
            )}

            {tab === 'password' && (
              <div className="bg-white rounded-2xl shadow-card p-8">
                <h2 className="font-display text-2xl font-semibold text-charcoal-900 mb-6">Change Password</h2>
                {pwSaved && (
                  <div className="flex items-center gap-2 px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-xl text-sm text-emerald-700 font-medium mb-5">
                    <CheckCircle2 size={16} />Password changed successfully
                  </div>
                )}
                <form onSubmit={savePassword} className="space-y-4">
                  <Input label="Current password" type="password" value={pwForm.current}
                    onChange={e => setPwForm(f => ({ ...f, current: e.target.value }))} error={pwErrors.current} />
                  <Input label="New password" type="password" value={pwForm.next}
                    onChange={e => setPwForm(f => ({ ...f, next: e.target.value }))} error={pwErrors.next} />
                  <Input label="Confirm new password" type="password" value={pwForm.confirm}
                    onChange={e => setPwForm(f => ({ ...f, confirm: e.target.value }))} error={pwErrors.confirm} />
                  <Button type="submit" size="md">Update Password</Button>
                </form>
              </div>
            )}

            {tab === 'orders' && (
              <div className="bg-white rounded-2xl shadow-card overflow-hidden">
                <div className="px-8 py-5 border-b border-charcoal-50">
                  <h2 className="font-display text-2xl font-semibold text-charcoal-900">Order History</h2>
                </div>
                {myOrders.length === 0 ? (
                  <div className="py-16 text-center text-charcoal-400 text-sm">No orders yet</div>
                ) : (
                  <div className="divide-y divide-charcoal-50">
                    {myOrders.map(o => (
                      <div key={o.id} className="px-8 py-5 flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-charcoal-900 text-sm">{o.orderNumber}</p>
                          <p className="text-xs text-charcoal-400 mt-0.5">{formatDateShort(o.createdAt)} · {o.items.length} item{o.items.length > 1 ? 's' : ''}</p>
                        </div>
                        <div className="flex items-center gap-4">
                          <Badge variant={o.status} />
                          <span className="font-semibold text-charcoal-800 text-sm">{formatCurrency(o.total)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

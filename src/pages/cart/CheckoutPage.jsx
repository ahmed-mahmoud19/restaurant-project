import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapPin, Package, CreditCard, Banknote, ChevronRight } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import { useOrders } from '../../context/OrderContext'
import { formatCurrency } from '../../utils/formatters'
import { validateRequired, validateZip } from '../../utils/validators'
import Input from '../../components/Input'
import Button from '../../components/Button'

const TAX_RATE = 0.09
const DELIVERY_FEE = 4.99

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart()
  const { user } = useAuth()
  const { placeOrder } = useOrders()
  const navigate = useNavigate()

  const [orderType, setOrderType] = useState('delivery')
  const [payment, setPayment] = useState('card')
  const [notes, setNotes] = useState('')
  const [loading, setLoading] = useState(false)
  const [address, setAddress] = useState({ street: '', city: '', state: '', zip: '' })
  const [card, setCard] = useState({ number: '', expiry: '', cvv: '', name: '' })
  const [errors, setErrors] = useState({})

  const deliveryFee = orderType === 'delivery' ? DELIVERY_FEE : 0
  const tax = subtotal * TAX_RATE
  const total = subtotal + tax + deliveryFee

  const validate = () => {
    const e = {}
    if (orderType === 'delivery') {
      const se = validateRequired(address.street, 'Street')
      if (se) e.street = se
      const ce = validateRequired(address.city, 'City')
      if (ce) e.city = ce
      const ze = validateZip(address.zip)
      if (ze) e.zip = ze
    }
    if (payment === 'card') {
      const clean = card.number.replace(/\s/g, '')
      if (!/^\d{16}$/.test(clean)) e.cardNumber = 'Enter a valid 16-digit card number'
      if (!card.expiry) e.expiry = 'Expiry required'
      if (!card.cvv || !/^\d{3,4}$/.test(card.cvv)) e.cvv = 'Invalid CVV'
      if (!card.name.trim()) e.cardName = 'Cardholder name required'
    }
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!items.length) { navigate('/cart'); return }
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    const order = placeOrder({
      customerId: user.id,
      customerName: user.name,
      customerEmail: user.email,
      items: items.map(i => ({ menuItemId: i.id, name: i.name, price: i.price, quantity: i.qty, subtotal: i.price * i.qty })),
      type: orderType,
      deliveryAddress: orderType === 'delivery' ? address : null,
      paymentMethod: payment,
      subtotal,
      tax,
      deliveryFee,
      total,
      notes,
    })
    clearCart()
    setLoading(false)
    navigate(`/order-confirmation/${order.id}`)
  }

  const setField = (setter) => (k, v) => { setter(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: '' })) }
  const setAddr = setField(setAddress)
  const setCardF = setField(setCard)

  return (
    <div className="min-h-screen bg-cream page-enter">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <h1 className="font-display text-4xl font-bold text-charcoal-900 mb-2">Checkout</h1>
        <p className="text-charcoal-500 text-sm mb-8">Complete your order details below</p>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl shadow-card p-6">
                <h2 className="font-display text-xl font-semibold text-charcoal-900 mb-5 flex items-center gap-2">
                  <Package size={18} className="text-gold-500" />Order Type
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  {[{ v: 'delivery', label: 'Delivery', icon: MapPin, sub: `+${formatCurrency(DELIVERY_FEE)}` },
                    { v: 'pickup', label: 'Pickup', icon: Package, sub: 'Free' }].map(({ v, label, icon: Icon, sub }) => (
                    <button key={v} type="button" onClick={() => setOrderType(v)}
                      className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
                        orderType === v ? 'border-gold-500 bg-gold-50' : 'border-charcoal-200 hover:border-charcoal-300'
                      }`}>
                      <Icon size={20} className={orderType === v ? 'text-gold-600' : 'text-charcoal-400'} />
                      <div className="text-left">
                        <p className={`text-sm font-semibold ${orderType === v ? 'text-gold-700' : 'text-charcoal-800'}`}>{label}</p>
                        <p className="text-xs text-charcoal-400">{sub}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {orderType === 'delivery' && (
                <div className="bg-white rounded-2xl shadow-card p-6">
                  <h2 className="font-display text-xl font-semibold text-charcoal-900 mb-5 flex items-center gap-2">
                    <MapPin size={18} className="text-gold-500" />Delivery Address
                  </h2>
                  <div className="space-y-4">
                    <Input label="Street address" placeholder="123 Main Street, Apt 4B"
                      value={address.street} onChange={e => setAddr('street', e.target.value)} error={errors.street} />
                    <div className="grid grid-cols-3 gap-3">
                      <div className="col-span-1">
                        <Input label="City" placeholder="New York"
                          value={address.city} onChange={e => setAddr('city', e.target.value)} error={errors.city} />
                      </div>
                      <div className="col-span-1">
                        <Input label="State" placeholder="NY"
                          value={address.state} onChange={e => setAddr('state', e.target.value)} />
                      </div>
                      <div className="col-span-1">
                        <Input label="ZIP code" placeholder="10001"
                          value={address.zip} onChange={e => setAddr('zip', e.target.value)} error={errors.zip} />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="bg-white rounded-2xl shadow-card p-6">
                <h2 className="font-display text-xl font-semibold text-charcoal-900 mb-5 flex items-center gap-2">
                  <CreditCard size={18} className="text-gold-500" />Payment Method
                </h2>
                <div className="grid grid-cols-2 gap-3 mb-5">
                  {[{ v: 'card', label: 'Credit / Debit Card', icon: CreditCard },
                    { v: 'cash', label: 'Cash on Delivery', icon: Banknote }].map(({ v, label, icon: Icon }) => (
                    <button key={v} type="button" onClick={() => setPayment(v)}
                      className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
                        payment === v ? 'border-gold-500 bg-gold-50' : 'border-charcoal-200 hover:border-charcoal-300'
                      }`}>
                      <Icon size={18} className={payment === v ? 'text-gold-600' : 'text-charcoal-400'} />
                      <span className={`text-sm font-semibold ${payment === v ? 'text-gold-700' : 'text-charcoal-700'}`}>{label}</span>
                    </button>
                  ))}
                </div>
                {payment === 'card' && (
                  <div className="space-y-4">
                    <Input label="Card number" placeholder="1234 5678 9012 3456"
                      value={card.number}
                      onChange={e => {
                        const v = e.target.value.replace(/\D/g,'').slice(0,16).replace(/(\d{4})/g,'$1 ').trim()
                        setCardF('number', v)
                      }} error={errors.cardNumber} maxLength={19} />
                    <div className="grid grid-cols-2 gap-3">
                      <Input label="Expiry" placeholder="MM/YY"
                        value={card.expiry}
                        onChange={e => {
                          let v = e.target.value.replace(/\D/g,'').slice(0,4)
                          if (v.length > 2) v = v.slice(0,2) + '/' + v.slice(2)
                          setCardF('expiry', v)
                        }} error={errors.expiry} maxLength={5} />
                      <Input label="CVV" placeholder="•••"
                        type="password" value={card.cvv}
                        onChange={e => setCardF('cvv', e.target.value.replace(/\D/g,'').slice(0,4))} error={errors.cvv} maxLength={4} />
                    </div>
                    <Input label="Cardholder name" placeholder="Name as on card"
                      value={card.name} onChange={e => setCardF('name', e.target.value)} error={errors.cardName} />
                  </div>
                )}
              </div>

              <div className="bg-white rounded-2xl shadow-card p-6">
                <h2 className="font-display text-xl font-semibold text-charcoal-900 mb-4">Order Notes</h2>
                <textarea value={notes} onChange={e => setNotes(e.target.value)}
                  placeholder="Dietary requirements, allergies, special requests..."
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-charcoal-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent placeholder:text-charcoal-300 resize-none font-body" />
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-card p-6 sticky top-24">
                <h2 className="font-display text-xl font-semibold text-charcoal-900 mb-5">Summary</h2>
                <div className="space-y-2 mb-5 max-h-48 overflow-y-auto">
                  {items.map(i => (
                    <div key={i.id} className="flex justify-between text-xs text-charcoal-500">
                      <span className="truncate flex-1">{i.name} ×{i.qty}</span>
                      <span className="ml-2 font-medium">{formatCurrency(i.price * i.qty)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-charcoal-100 pt-4 space-y-2">
                  {[
                    { label: 'Subtotal', value: formatCurrency(subtotal) },
                    { label: 'Delivery', value: orderType === 'delivery' ? formatCurrency(DELIVERY_FEE) : 'Free' },
                    { label: 'Tax (9%)', value: formatCurrency(tax) },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between text-sm">
                      <span className="text-charcoal-500">{label}</span>
                      <span className="font-medium">{value}</span>
                    </div>
                  ))}
                  <div className="border-t border-charcoal-100 pt-3 flex justify-between">
                    <span className="font-bold text-charcoal-900">Total</span>
                    <span className="font-bold text-gold-600 text-lg">{formatCurrency(total)}</span>
                  </div>
                </div>
                <Button type="submit" size="lg" loading={loading} className="w-full mt-5">
                  Place Order <ChevronRight size={16} />
                </Button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

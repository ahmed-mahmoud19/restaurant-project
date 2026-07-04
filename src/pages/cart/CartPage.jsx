import { Link, useNavigate } from 'react-router-dom'
import { ShoppingCart, ArrowRight, Trash2 } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { formatCurrency } from '../../utils/formatters'
import CartItem from './CartItem'
import Button from '../../components/Button'
import EmptyState from '../../components/EmptyState'

const TAX_RATE = 0.09
const DELIVERY_FEE = 4.99

export default function CartPage() {
  const { items, removeItem, setQty, clearCart, subtotal, itemCount } = useCart()
  const navigate = useNavigate()
  const tax = subtotal * TAX_RATE
  const total = subtotal + tax + (items.length > 0 ? DELIVERY_FEE : 0)

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-cream page-enter">
        <EmptyState icon={<ShoppingCart size={48} className="text-charcoal-200" />}
          title="Your cart is empty"
          description="Add some dishes from our menu to get started"
          action={<Link to="/menu"><Button size="lg">Browse Menu</Button></Link>}
        />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cream page-enter">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-4xl font-bold text-charcoal-900">Your Cart</h1>
            <p className="text-charcoal-500 text-sm mt-1">{itemCount} item{itemCount !== 1 ? 's' : ''}</p>
          </div>
          <button onClick={clearCart}
            className="flex items-center gap-2 text-sm text-charcoal-400 hover:text-red-500 transition-colors px-3 py-2 rounded-xl hover:bg-red-50">
            <Trash2 size={16} />Clear cart
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-card px-6">
              {items.map(item => (
                <CartItem key={item.id} item={item}
                  onRemove={() => removeItem(item.id)}
                  onQtyChange={(qty) => { if (qty < 1) removeItem(item.id); else setQty(item.id, qty) }}
                />
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-card p-6 sticky top-24">
              <h2 className="font-display text-xl font-semibold text-charcoal-900 mb-6">Order Summary</h2>
              <div className="space-y-3 mb-5">
                {[
                  { label: 'Subtotal', value: formatCurrency(subtotal) },
                  { label: 'Delivery fee', value: formatCurrency(DELIVERY_FEE) },
                  { label: `Tax (${(TAX_RATE * 100).toFixed(0)}%)`, value: formatCurrency(tax) },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between text-sm">
                    <span className="text-charcoal-500">{label}</span>
                    <span className="font-medium text-charcoal-800">{value}</span>
                  </div>
                ))}
                <div className="border-t border-charcoal-100 pt-3 flex justify-between">
                  <span className="font-bold text-charcoal-900">Total</span>
                  <span className="font-bold text-gold-600 text-lg">{formatCurrency(total)}</span>
                </div>
              </div>
              <Button size="lg" className="w-full" onClick={() => navigate('/checkout')}>
                Proceed to Checkout <ArrowRight size={16} />
              </Button>
              <Link to="/menu" className="block text-center text-sm text-charcoal-500 hover:text-charcoal-800 mt-4 transition-colors">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

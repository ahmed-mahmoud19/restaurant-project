import { useEffect, useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { CheckCircle2, Package, MapPin, Clock, ArrowRight } from 'lucide-react'
import { useOrders } from '../../context/OrderContext'
import { formatCurrency, formatDate } from '../../utils/formatters'
import Badge from '../../components/Badge'

export default function OrderConfirmationPage() {
  const { orderId } = useParams()
  const { orders } = useOrders()
  const navigate = useNavigate()
  const [order, setOrder] = useState(null)

  useEffect(() => {
    const found = orders.find(o => o.id === orderId)
    if (!found) { navigate('/'); return }
    setOrder(found)
  }, [orderId, orders])

  if (!order) return null

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4 py-16 page-enter">
      <div className="w-full max-w-lg">
        <div className="text-center mb-10">
          <div className="w-20 h-20 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 size={40} className="text-emerald-500" />
          </div>
          <h1 className="font-display text-4xl font-bold text-charcoal-900 mb-2">Order Confirmed!</h1>
          <p className="text-charcoal-500">Thank you, your order is being prepared</p>
        </div>

        <div className="bg-white rounded-2xl shadow-elegant overflow-hidden">
          <div className="px-6 py-5 border-b border-charcoal-50 flex items-center justify-between">
            <div>
              <p className="text-xs text-charcoal-400 font-medium uppercase tracking-wider">Order Number</p>
              <p className="font-display text-2xl font-bold text-charcoal-900 mt-0.5">{order.orderNumber}</p>
            </div>
            <Badge variant={order.status} />
          </div>

          <div className="px-6 py-4 space-y-3">
            {order.items.map(i => (
              <div key={i.menuItemId} className="flex justify-between text-sm">
                <span className="text-charcoal-700">{i.name} <span className="text-charcoal-400">×{i.quantity}</span></span>
                <span className="font-medium text-charcoal-900">{formatCurrency(i.subtotal)}</span>
              </div>
            ))}
          </div>

          <div className="px-6 py-4 bg-charcoal-50 border-t border-charcoal-100 space-y-2">
            {[
              { label: 'Subtotal', value: formatCurrency(order.subtotal) },
              { label: 'Delivery fee', value: order.deliveryFee ? formatCurrency(order.deliveryFee) : 'Free' },
              { label: 'Tax', value: formatCurrency(order.tax) },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between text-xs text-charcoal-500">
                <span>{label}</span><span className="font-medium">{value}</span>
              </div>
            ))}
            <div className="flex justify-between font-bold text-charcoal-900 pt-1 border-t border-charcoal-200">
              <span>Total</span><span className="text-gold-600">{formatCurrency(order.total)}</span>
            </div>
          </div>

          <div className="px-6 py-5 grid grid-cols-2 gap-4 border-t border-charcoal-50">
            <div className="flex items-start gap-2">
              <Package size={15} className="text-gold-500 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs text-charcoal-400 font-medium">Order Type</p>
                <p className="text-sm font-semibold text-charcoal-800 capitalize mt-0.5">{order.type}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Clock size={15} className="text-gold-500 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs text-charcoal-400 font-medium">Placed at</p>
                <p className="text-sm font-semibold text-charcoal-800 mt-0.5">{formatDate(order.createdAt)}</p>
              </div>
            </div>
            {order.deliveryAddress && (
              <div className="flex items-start gap-2 col-span-2">
                <MapPin size={15} className="text-gold-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-charcoal-400 font-medium">Delivery to</p>
                  <p className="text-sm font-semibold text-charcoal-800 mt-0.5">
                    {order.deliveryAddress.street}, {order.deliveryAddress.city} {order.deliveryAddress.zip}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-4 mt-6">
          <Link to="/menu" className="flex-1">
            <button className="w-full px-5 py-3 border border-charcoal-200 rounded-xl text-sm font-medium text-charcoal-700 hover:bg-charcoal-50 transition-colors">
              Order Again
            </button>
          </Link>
          <Link to="/profile" className="flex-1">
            <button className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-charcoal-900 text-white rounded-xl text-sm font-medium hover:bg-gold-500 transition-colors">
              Track Order <ArrowRight size={15} />
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}

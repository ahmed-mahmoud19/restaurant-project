import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { TrendingUp, ShoppingBag, Users, Clock, ArrowRight, AlertCircle } from 'lucide-react'
import { useOrders } from '../../context/OrderContext'
import { formatCurrency, formatDateShort } from '../../utils/formatters'
import Badge from '../../components/Badge'

function StatCard({ icon: Icon, label, value, sub, accent }) {
  return (
    <div className="bg-charcoal-700 rounded-2xl p-6 border border-charcoal-600">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${accent}`}>
          <Icon size={20} />
        </div>
      </div>
      <p className="font-display text-3xl font-bold text-white">{value}</p>
      <p className="text-sm text-charcoal-300 mt-1">{label}</p>
      {sub && <p className="text-xs text-charcoal-500 mt-2">{sub}</p>}
    </div>
  )
}

export default function AdminDashboardPage() {
  const { orders } = useOrders()

  const stats = useMemo(() => {
    const totalRevenue = orders.filter(o => o.status === 'delivered').reduce((s, o) => s + o.total, 0)
    const today = new Date().toDateString()
    const todayOrders = orders.filter(o => new Date(o.createdAt).toDateString() === today)
    const todayRevenue = todayOrders.filter(o => o.status === 'delivered').reduce((s, o) => s + o.total, 0)
    const activeOrders = orders.filter(o => ['pending','confirmed','preparing','ready'].includes(o.status))
    const openDisputes = orders.filter(o => o.dispute?.status === 'open')
    const uniqueCustomers = new Set(orders.map(o => o.customerId)).size
    return { totalRevenue, todayOrders: todayOrders.length, todayRevenue, activeOrders: activeOrders.length, openDisputes: openDisputes.length, uniqueCustomers }
  }, [orders])

  const recentOrders = [...orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 6)

  return (
    <div className="page-enter space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-white">Dashboard</h1>
        <p className="text-charcoal-400 text-sm mt-1">Your restaurant at a glance</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon={TrendingUp} label="Total Revenue" value={formatCurrency(stats.totalRevenue)}
          accent="bg-gold-500/20 text-gold-400" sub="All time, delivered orders" />
        <StatCard icon={ShoppingBag} label="Today's Orders" value={stats.todayOrders}
          accent="bg-blue-500/20 text-blue-400" sub={`${formatCurrency(stats.todayRevenue)} earned today`} />
        <StatCard icon={Clock} label="Active Orders" value={stats.activeOrders}
          accent="bg-amber-500/20 text-amber-400" sub="Pending through ready" />
        <StatCard icon={Users} label="Customers" value={stats.uniqueCustomers}
          accent="bg-emerald-500/20 text-emerald-400" sub="Unique customers total" />
      </div>

      {stats.openDisputes > 0 && (
        <div className="flex items-center gap-4 bg-orange-500/10 border border-orange-500/30 rounded-2xl px-5 py-4">
          <AlertCircle size={20} className="text-orange-400 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-orange-300 font-semibold text-sm">{stats.openDisputes} open dispute{stats.openDisputes > 1 ? 's' : ''} need attention</p>
            <p className="text-orange-400/70 text-xs mt-0.5">Review and resolve customer disputes promptly</p>
          </div>
          <Link to="/admin/orders?filter=dispute"
            className="flex items-center gap-1 text-orange-300 text-sm font-semibold hover:text-orange-200 transition-colors flex-shrink-0">
            Review <ArrowRight size={14} />
          </Link>
        </div>
      )}

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-xl font-semibold text-white">Recent Orders</h2>
          <Link to="/admin/orders" className="flex items-center gap-1 text-sm text-gold-400 hover:text-gold-300 transition-colors">
            View all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="bg-charcoal-700 rounded-2xl border border-charcoal-600 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-charcoal-600">
                {['Order', 'Customer', 'Items', 'Total', 'Status', 'Date'].map(h => (
                  <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-charcoal-400 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-charcoal-600">
              {recentOrders.map(o => (
                <tr key={o.id} className="hover:bg-charcoal-600/40 transition-colors">
                  <td className="px-5 py-4 font-semibold text-white">{o.orderNumber}</td>
                  <td className="px-5 py-4 text-charcoal-300">{o.customerName}</td>
                  <td className="px-5 py-4 text-charcoal-400">{o.items.length} item{o.items.length > 1 ? 's' : ''}</td>
                  <td className="px-5 py-4 font-semibold text-white">{formatCurrency(o.total)}</td>
                  <td className="px-5 py-4"><Badge variant={o.status} /></td>
                  <td className="px-5 py-4 text-charcoal-400 text-xs">{formatDateShort(o.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {recentOrders.length === 0 && (
            <div className="py-12 text-center text-charcoal-500 text-sm">No orders yet</div>
          )}
        </div>
      </div>
    </div>
  )
}

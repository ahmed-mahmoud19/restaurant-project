import { useState, useEffect, useCallback } from 'react'
import { RefreshCw, Clock, CheckCircle2, ChefHat } from 'lucide-react'
import { useOrders } from '../../context/OrderContext'
import { formatCurrency, timeAgo } from '../../utils/formatters'
import Badge from '../../components/Badge'

const KITCHEN_STATUSES = ['pending', 'confirmed', 'preparing', 'ready']

const STATUS_ACTIONS = {
  pending:   { next: 'confirmed',  label: 'Confirm Order',  cls: 'bg-blue-500 hover:bg-blue-600 text-white' },
  confirmed: { next: 'preparing',  label: 'Start Preparing', cls: 'bg-amber-500 hover:bg-amber-600 text-white' },
  preparing: { next: 'ready',      label: 'Mark Ready',      cls: 'bg-emerald-500 hover:bg-emerald-600 text-white' },
  ready:     { next: 'delivered',  label: 'Mark Delivered',  cls: 'bg-purple-500 hover:bg-purple-600 text-white' },
}

function ElapsedTimer({ since }) {
  const [elapsed, setElapsed] = useState('')
  useEffect(() => {
    const tick = () => setElapsed(timeAgo(since))
    tick()
    const id = setInterval(tick, 30000)
    return () => clearInterval(id)
  }, [since])
  return <span>{elapsed}</span>
}

function KitchenOrderCard({ order, onAdvance }) {
  const action = STATUS_ACTIONS[order.status]
  const isUrgent = (Date.now() - new Date(order.createdAt).getTime()) > 15 * 60 * 1000

  return (
    <div className={`bg-slate-800 rounded-2xl overflow-hidden border transition-all duration-300 ${
      isUrgent && order.status !== 'ready' ? 'border-red-500/60 shadow-lg shadow-red-500/10' : 'border-slate-700'
    }`}>
      <div className="px-5 py-4 border-b border-slate-700 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-display text-lg font-bold text-white">{order.orderNumber}</span>
            <Badge variant={order.status} />
            {isUrgent && order.status !== 'ready' && (
              <span className="px-2 py-0.5 bg-red-500/20 text-red-400 text-xs font-bold rounded-md animate-pulse">URGENT</span>
            )}
          </div>
          <div className="flex items-center gap-3 mt-1 text-xs text-slate-400">
            <span className="capitalize">{order.type}</span>
            <span>·</span>
            <span className="flex items-center gap-1"><Clock size={11} /><ElapsedTimer since={order.createdAt} /></span>
          </div>
        </div>
        <div className="text-right">
          <p className="text-white font-bold">{formatCurrency(order.total)}</p>
          <p className="text-slate-400 text-xs mt-0.5">{order.customerName.split(' ')[0]}</p>
        </div>
      </div>

      <div className="px-5 py-4 space-y-2">
        {order.items.map((item, i) => (
          <div key={i} className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-lg bg-slate-700 flex items-center justify-center text-sm font-bold text-white flex-shrink-0">
                {item.quantity}
              </span>
              <span className="text-slate-100 text-sm font-medium">{item.name}</span>
            </div>
            <span className="text-slate-400 text-xs mt-1 flex-shrink-0">{formatCurrency(item.subtotal)}</span>
          </div>
        ))}
      </div>

      {order.notes && (
        <div className="px-5 pb-3">
          <div className="px-3 py-2 bg-amber-500/10 border border-amber-500/20 rounded-xl">
            <p className="text-amber-300 text-xs font-semibold uppercase tracking-wide mb-1">Note</p>
            <p className="text-amber-100 text-xs">{order.notes}</p>
          </div>
        </div>
      )}

      {action && (
        <div className="px-5 pb-5">
          <button onClick={() => onAdvance(order.id, action.next)}
            className={`w-full py-3 rounded-xl text-sm font-bold transition-all duration-200 ${action.cls}`}>
            {action.label}
          </button>
        </div>
      )}
    </div>
  )
}

export default function KitchenDashboard() {
  const { orders, updateStatus, refreshOrders } = useOrders()
  const [lastRefresh, setLastRefresh] = useState(new Date())

  const refresh = useCallback(() => {
    refreshOrders()
    setLastRefresh(new Date())
  }, [refreshOrders])

  useEffect(() => {
    const id = setInterval(refresh, 30000)
    return () => clearInterval(id)
  }, [refresh])

  const activeOrders = orders.filter(o => KITCHEN_STATUSES.includes(o.status))
    .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))

  const cols = {
    pending:   activeOrders.filter(o => o.status === 'pending'),
    confirmed: activeOrders.filter(o => o.status === 'confirmed'),
    preparing: activeOrders.filter(o => o.status === 'preparing'),
    ready:     activeOrders.filter(o => o.status === 'ready'),
  }

  const COL_LABELS = {
    pending:   { label: 'Incoming', color: 'text-gray-400', dot: 'bg-gray-400' },
    confirmed: { label: 'Confirmed', color: 'text-blue-400', dot: 'bg-blue-400' },
    preparing: { label: 'Preparing', color: 'text-amber-400', dot: 'bg-amber-400' },
    ready:     { label: 'Ready', color: 'text-emerald-400', dot: 'bg-emerald-400' },
  }

  const handleAdvance = (id, nextStatus) => {
    updateStatus(id, nextStatus)
  }

  return (
    <div className="page-enter">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">Live Orders</h1>
          <p className="text-slate-400 text-sm mt-0.5">
            {activeOrders.length} active order{activeOrders.length !== 1 ? 's' : ''} · Refreshes every 30s
          </p>
        </div>
        <div className="flex items-center gap-3">
          <p className="text-xs text-slate-500">Updated {timeAgo(lastRefresh.toISOString())}</p>
          <button onClick={refresh}
            className="flex items-center gap-2 px-4 py-2 bg-slate-700 text-slate-200 rounded-xl text-sm font-medium hover:bg-slate-600 transition-colors">
            <RefreshCw size={15} />Refresh
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {KITCHEN_STATUSES.map(status => {
          const { label, color, dot } = COL_LABELS[status]
          const colOrders = cols[status]
          return (
            <div key={status} className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${dot}`} />
                  <span className={`text-sm font-semibold uppercase tracking-wider ${color}`}>{label}</span>
                </div>
                <span className="text-xs text-slate-500 bg-slate-800 px-2 py-0.5 rounded-md font-medium">
                  {colOrders.length}
                </span>
              </div>
              <div className="flex flex-col gap-3 min-h-[200px]">
                {colOrders.length === 0 ? (
                  <div className="flex-1 flex flex-col items-center justify-center py-12 text-center bg-slate-800/40 rounded-2xl border-2 border-dashed border-slate-700/60">
                    <ChefHat size={24} className="text-slate-600 mb-2" />
                    <p className="text-slate-600 text-xs">No orders here</p>
                  </div>
                ) : (
                  colOrders.map(order => (
                    <KitchenOrderCard key={order.id} order={order} onAdvance={handleAdvance} />
                  ))
                )}
              </div>
            </div>
          )
        })}
      </div>

      {activeOrders.length === 0 && (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-20 h-20 rounded-full bg-slate-800 flex items-center justify-center mb-5">
            <CheckCircle2 size={36} className="text-emerald-500" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-white mb-2">All caught up!</h2>
          <p className="text-slate-400 text-sm">No active orders right now. New orders will appear here automatically.</p>
        </div>
      )}
    </div>
  )
}

import { useState, useMemo } from 'react'
import { Search, Filter, MessageSquare, ChevronDown, CheckCircle2, X } from 'lucide-react'
import { useOrders } from '../../../context/OrderContext'
import { formatCurrency, formatDate } from '../../../utils/formatters'
import Badge from '../../../components/Badge'
import Modal from '../../../components/Modal'
import Button from '../../../components/Button'
import { ORDER_STATUSES } from '../../../data/mockData'

function OrderDetailModal({ order, onClose, onStatusChange, onDisputeUpdate }) {
  const [status, setStatus] = useState(order.status)
  const [disputeRes, setDisputeRes] = useState(order.dispute?.resolution || '')
  const [disputeStatus, setDisputeStatus] = useState(order.dispute?.status || 'open')

  const handleSaveStatus = () => { onStatusChange(order.id, status); onClose() }
  const handleSaveDispute = () => {
    onDisputeUpdate(order.id, { ...order.dispute, resolution: disputeRes, status: disputeStatus })
    onClose()
  }

  return (
    <Modal isOpen onClose={onClose} title={`Order ${order.orderNumber}`} size="lg">
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4 text-sm">
          {[
            { label: 'Customer', value: order.customerName },
            { label: 'Email', value: order.customerEmail },
            { label: 'Order Type', value: order.type, cls: 'capitalize' },
            { label: 'Payment', value: order.paymentMethod, cls: 'capitalize' },
            { label: 'Placed', value: formatDate(order.createdAt) },
            { label: 'Total', value: formatCurrency(order.total), cls: 'font-bold text-gold-600' },
          ].map(({ label, value, cls }) => (
            <div key={label}>
              <p className="text-xs text-charcoal-400 font-medium uppercase tracking-wide mb-1">{label}</p>
              <p className={`text-charcoal-900 font-medium ${cls || ''}`}>{value}</p>
            </div>
          ))}
        </div>

        {order.deliveryAddress && (
          <div className="bg-charcoal-50 rounded-xl px-4 py-3 text-sm text-charcoal-700">
            <p className="text-xs font-semibold text-charcoal-400 uppercase tracking-wide mb-1">Delivery Address</p>
            {order.deliveryAddress.street}, {order.deliveryAddress.city}, {order.deliveryAddress.state} {order.deliveryAddress.zip}
          </div>
        )}

        <div>
          <p className="text-xs font-semibold text-charcoal-400 uppercase tracking-wide mb-3">Items</p>
          <div className="divide-y divide-charcoal-100 border border-charcoal-100 rounded-xl overflow-hidden">
            {order.items.map((item, i) => (
              <div key={i} className="flex justify-between px-4 py-3 text-sm">
                <span className="text-charcoal-700">{item.name} <span className="text-charcoal-400">×{item.quantity}</span></span>
                <span className="font-medium text-charcoal-900">{formatCurrency(item.subtotal)}</span>
              </div>
            ))}
            <div className="flex justify-between px-4 py-3 bg-charcoal-50 font-bold text-sm">
              <span>Total</span><span className="text-gold-600">{formatCurrency(order.total)}</span>
            </div>
          </div>
        </div>

        {order.notes && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-sm text-amber-800">
            <p className="font-semibold text-xs uppercase tracking-wide text-amber-600 mb-1">Customer Note</p>
            {order.notes}
          </div>
        )}

        <div>
          <p className="text-xs font-semibold text-charcoal-400 uppercase tracking-wide mb-3">Update Status</p>
          <div className="flex flex-wrap gap-2">
            {Object.entries(ORDER_STATUSES).map(([key, { label }]) => (
              <button key={key} onClick={() => setStatus(key)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold border-2 transition-all ${
                  status === key ? 'border-gold-500 bg-gold-50 text-gold-700' : 'border-charcoal-200 text-charcoal-600 hover:border-charcoal-300'
                }`}>{label}</button>
            ))}
          </div>
          <Button size="sm" className="mt-3" onClick={handleSaveStatus}>Save Status</Button>
        </div>

        {order.dispute && (
          <div className="border border-orange-200 bg-orange-50 rounded-xl p-4 space-y-3">
            <div className="flex items-center gap-2">
              <MessageSquare size={16} className="text-orange-500" />
              <p className="text-sm font-semibold text-orange-800">Customer Dispute</p>
              <Badge variant={order.dispute.status} />
            </div>
            <p className="text-sm text-orange-700">{order.dispute.reason}</p>
            <textarea value={disputeRes} onChange={e => setDisputeRes(e.target.value)}
              placeholder="Enter resolution notes..."
              rows={3}
              className="w-full px-3 py-2 rounded-xl border border-orange-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-orange-300 resize-none font-body" />
            <div className="flex items-center gap-3">
              <select value={disputeStatus} onChange={e => setDisputeStatus(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl border border-charcoal-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400">
                <option value="open">Open</option>
                <option value="resolved">Resolved</option>
              </select>
              <Button size="sm" onClick={handleSaveDispute}>Save Resolution</Button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  )
}

export default function OrderManagementPage() {
  const { orders, updateStatus, updateDispute } = useOrders()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selectedOrder, setSelectedOrder] = useState(null)

  const filtered = useMemo(() => {
    return orders
      .filter(o => {
        const matchSearch = !search || o.orderNumber.toLowerCase().includes(search.toLowerCase()) || o.customerName.toLowerCase().includes(search.toLowerCase()) || o.customerEmail.toLowerCase().includes(search.toLowerCase())
        const matchStatus = !statusFilter || o.status === statusFilter
        return matchSearch && matchStatus
      })
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  }, [orders, search, statusFilter])

  return (
    <div className="page-enter space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-white">Order Management</h1>
        <p className="text-charcoal-400 text-sm mt-1">{orders.length} total orders</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal-400 pointer-events-none" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search by order, name, or email..."
            className="w-full pl-10 pr-4 py-3 bg-charcoal-700 border border-charcoal-600 rounded-xl text-white text-sm placeholder:text-charcoal-500 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent" />
        </div>
        <div className="relative">
          <Filter size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal-400 pointer-events-none" />
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
            className="pl-10 pr-8 py-3 bg-charcoal-700 border border-charcoal-600 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-gold-400 appearance-none">
            <option value="">All Statuses</option>
            {Object.entries(ORDER_STATUSES).map(([k, { label }]) => (
              <option key={k} value={k}>{label}</option>
            ))}
          </select>
          <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal-400 pointer-events-none" />
        </div>
      </div>

      <div className="bg-charcoal-700 rounded-2xl border border-charcoal-600 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-charcoal-600">
                {['Order #', 'Customer', 'Type', 'Items', 'Total', 'Status', 'Dispute', 'Date', ''].map(h => (
                  <th key={h} className="text-left px-5 py-4 text-xs font-semibold text-charcoal-400 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-charcoal-600">
              {filtered.map(o => (
                <tr key={o.id} className="hover:bg-charcoal-600/40 transition-colors cursor-pointer" onClick={() => setSelectedOrder(o)}>
                  <td className="px-5 py-4 font-bold text-white">{o.orderNumber}</td>
                  <td className="px-5 py-4">
                    <p className="text-white font-medium">{o.customerName}</p>
                    <p className="text-charcoal-500 text-xs">{o.customerEmail}</p>
                  </td>
                  <td className="px-5 py-4 text-charcoal-300 capitalize">{o.type}</td>
                  <td className="px-5 py-4 text-charcoal-400">{o.items.length}</td>
                  <td className="px-5 py-4 font-bold text-white">{formatCurrency(o.total)}</td>
                  <td className="px-5 py-4"><Badge variant={o.status} /></td>
                  <td className="px-5 py-4">
                    {o.dispute ? <Badge variant={o.dispute.status} label={o.dispute.status === 'open' ? 'Open' : 'Resolved'} /> : <span className="text-charcoal-600 text-xs">—</span>}
                  </td>
                  <td className="px-5 py-4 text-charcoal-400 text-xs whitespace-nowrap">{new Date(o.createdAt).toLocaleDateString()}</td>
                  <td className="px-5 py-4">
                    <button className="px-3 py-1.5 bg-charcoal-600 hover:bg-charcoal-500 text-charcoal-200 rounded-lg text-xs font-medium transition-colors"
                      onClick={e => { e.stopPropagation(); setSelectedOrder(o) }}>
                      Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="py-16 text-center text-charcoal-500 text-sm">No orders match your filters</div>
          )}
        </div>
      </div>

      {selectedOrder && (
        <OrderDetailModal
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
          onStatusChange={updateStatus}
          onDisputeUpdate={updateDispute}
        />
      )}
    </div>
  )
}

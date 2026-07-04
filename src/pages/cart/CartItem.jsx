import { Minus, Plus, Trash2 } from 'lucide-react'
import { formatCurrency } from '../../utils/formatters'

export default function CartItem({ item, onRemove, onQtyChange }) {
  return (
    <div className="flex gap-4 py-5 border-b border-charcoal-50 last:border-0">
      <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-charcoal-900 text-sm truncate">{item.name}</h4>
        <p className="text-gold-600 font-bold text-base mt-1">{formatCurrency(item.price)}</p>
        <div className="flex items-center gap-3 mt-3">
          <div className="flex items-center gap-2 bg-charcoal-50 rounded-xl p-1">
            <button onClick={() => onQtyChange(item.qty - 1)} disabled={item.qty <= 1}
              className="w-7 h-7 flex items-center justify-center rounded-lg text-charcoal-600 hover:bg-white hover:shadow-sm transition-all disabled:opacity-30 disabled:cursor-not-allowed">
              <Minus size={14} />
            </button>
            <span className="w-6 text-center text-sm font-semibold text-charcoal-900">{item.qty}</span>
            <button onClick={() => onQtyChange(item.qty + 1)}
              className="w-7 h-7 flex items-center justify-center rounded-lg text-charcoal-600 hover:bg-white hover:shadow-sm transition-all">
              <Plus size={14} />
            </button>
          </div>
          <button onClick={onRemove}
            className="ml-auto p-2 rounded-xl text-charcoal-300 hover:text-red-500 hover:bg-red-50 transition-colors">
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      <div className="flex-shrink-0 text-right">
        <p className="font-bold text-charcoal-900 text-sm">{formatCurrency(item.price * item.qty)}</p>
      </div>
    </div>
  )
}

import { Plus, Clock, Flame, Star } from 'lucide-react'
import { formatCurrency } from '../../utils/formatters'

export default function MenuCard({ item, onAdd }) {
  return (
    <div className="group bg-white rounded-2xl shadow-card overflow-hidden card-hover border border-charcoal-50 flex flex-col">
      <div className="relative h-48 overflow-hidden">
        <img src={item.image} alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        {!item.available && (
          <div className="absolute inset-0 bg-charcoal-900/70 flex items-center justify-center">
            <span className="text-white text-sm font-semibold tracking-wide">Unavailable</span>
          </div>
        )}
        {item.featured && item.available && (
          <div className="absolute top-3 left-3">
            <span className="px-2.5 py-1 bg-gold-500 text-white text-xs font-semibold rounded-lg">Featured</span>
          </div>
        )}
        {item.tags?.includes('vegetarian') && (
          <div className="absolute top-3 right-3">
            <span className="px-2 py-1 bg-emerald-500 text-white text-xs font-semibold rounded-lg">🌿 Veg</span>
          </div>
        )}
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display text-lg font-semibold text-charcoal-900 leading-tight">{item.name}</h3>
          <span className="font-bold text-gold-600 text-lg flex-shrink-0">{formatCurrency(item.price)}</span>
        </div>
        <p className="text-xs text-charcoal-500 leading-relaxed line-clamp-2 flex-1 mb-4">{item.description}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs text-charcoal-400">
            <span className="flex items-center gap-1"><Clock size={12} />{item.prepTime}m</span>
            {item.calories > 0 && <span className="flex items-center gap-1"><Flame size={12} />{item.calories} cal</span>}
            <span className="flex items-center gap-0.5"><Star size={12} className="text-gold-400" />4.9</span>
          </div>
          <button onClick={() => onAdd(item)} disabled={!item.available}
            className="w-9 h-9 rounded-xl bg-charcoal-900 text-white flex items-center justify-center hover:bg-gold-500 transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0">
            <Plus size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}

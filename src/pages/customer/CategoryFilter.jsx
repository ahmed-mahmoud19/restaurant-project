import { CATEGORIES } from '../../data/mockData'

export default function CategoryFilter({ active, onSelect }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
      <button
        onClick={() => onSelect('')}
        className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap flex-shrink-0 transition-all duration-200 ${
          !active ? 'bg-charcoal-900 text-white shadow-md' : 'bg-white text-charcoal-600 hover:bg-charcoal-50 border border-charcoal-200'
        }`}>
        All Items
      </button>
      {CATEGORIES.map(cat => (
        <button
          key={cat.id}
          onClick={() => onSelect(cat.id)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap flex-shrink-0 transition-all duration-200 ${
            active === cat.id ? 'bg-charcoal-900 text-white shadow-md' : 'bg-white text-charcoal-600 hover:bg-charcoal-50 border border-charcoal-200'
          }`}>
          <span>{cat.icon}</span>{cat.label}
        </button>
      ))}
    </div>
  )
}

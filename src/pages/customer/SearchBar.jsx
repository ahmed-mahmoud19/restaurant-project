import { Search, X } from 'lucide-react'

export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative">
      <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal-400 pointer-events-none" />
      <input
        type="text"
        placeholder="Search dishes..."
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full pl-11 pr-10 py-3 rounded-xl border border-charcoal-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent placeholder:text-charcoal-300 transition-all"
      />
      {value && (
        <button onClick={() => onChange('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal-400 hover:text-charcoal-700 transition-colors">
          <X size={16} />
        </button>
      )}
    </div>
  )
}

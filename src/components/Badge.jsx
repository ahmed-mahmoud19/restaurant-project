const variants = {
  pending:   'bg-gray-100 text-gray-600',
  confirmed: 'bg-blue-100 text-blue-700',
  preparing: 'bg-amber-100 text-amber-700',
  ready:     'bg-emerald-100 text-emerald-700',
  delivered: 'bg-purple-100 text-purple-700',
  cancelled: 'bg-red-100 text-red-600',
  open:      'bg-orange-100 text-orange-700',
  resolved:  'bg-green-100 text-green-700',
  available: 'bg-emerald-100 text-emerald-700',
  unavailable: 'bg-red-100 text-red-500',
  admin:     'bg-gold-100 text-gold-700',
  kitchen:   'bg-blue-100 text-blue-700',
  customer:  'bg-charcoal-100 text-charcoal-600',
}

export default function Badge({ variant = 'pending', label, className = '' }) {
  const cls = variants[variant] || 'bg-charcoal-100 text-charcoal-600'
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold tracking-wide ${cls} ${className}`}>
      {label || variant.charAt(0).toUpperCase() + variant.slice(1)}
    </span>
  )
}

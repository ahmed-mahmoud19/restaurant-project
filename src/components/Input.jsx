export default function Input({ label, error, helper, className = '', ...props }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-charcoal-700">{label}</label>
      )}
      <input
        className={`w-full px-4 py-3 rounded-xl border text-sm font-body bg-white transition-all duration-200
          focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent placeholder:text-charcoal-300
          ${error ? 'border-red-400 bg-red-50' : 'border-charcoal-200 hover:border-charcoal-300'}`}
        {...props}
      />
      {error && <p className="text-xs text-red-500 font-medium">{error}</p>}
      {helper && !error && <p className="text-xs text-charcoal-400">{helper}</p>}
    </div>
  )
}

export default function EmptyState({ icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
      {icon && <div className="text-6xl mb-4">{icon}</div>}
      <h3 className="font-display text-2xl font-semibold text-charcoal-800 mb-2">{title}</h3>
      {description && <p className="text-sm text-charcoal-400 max-w-sm mb-6">{description}</p>}
      {action}
    </div>
  )
}

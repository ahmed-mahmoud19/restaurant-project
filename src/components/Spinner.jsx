export default function Spinner({ size = 'md', className = '' }) {
  const sizes = { sm: 'w-4 h-4 border-2', md: 'w-8 h-8 border-2', lg: 'w-12 h-12 border-3' }
  return (
    <span className={`inline-block rounded-full border-current border-t-transparent animate-spin text-gold-500 ${sizes[size]} ${className}`} />
  )
}

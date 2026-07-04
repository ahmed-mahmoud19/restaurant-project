import { useState, useMemo, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react'
import { useMenu } from '../../context/MenuContext'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import MenuCard from './MenuCard'
import CategoryFilter from './CategoryFilter'
import SearchBar from './SearchBar'
import EmptyState from '../../components/EmptyState'

export default function MenuPage() {
  const { items } = useMenu()
  const { addItem, itemCount } = useCart()
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState(searchParams.get('category') || '')
  const [added, setAdded] = useState(null)

  useEffect(() => {
    const cat = searchParams.get('category')
    if (cat) setCategory(cat)
  }, [searchParams])

  const filtered = useMemo(() => {
    return items.filter(item => {
      const matchCat = !category || item.category === category
      const matchSearch = !search || item.name.toLowerCase().includes(search.toLowerCase()) || item.description.toLowerCase().includes(search.toLowerCase())
      return matchCat && matchSearch
    })
  }, [items, search, category])

  const handleAdd = (item) => {
    if (!isAuthenticated) { navigate('/login'); return }
    addItem(item)
    setAdded(item.id)
    setTimeout(() => setAdded(null), 1200)
  }

  return (
    <div className="min-h-screen bg-cream page-enter">
      <div className="bg-charcoal-900 py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-gold-400 text-xs font-semibold tracking-widest uppercase mb-3">Our Offerings</p>
          <h1 className="font-display text-5xl font-bold text-white mb-2">The Menu</h1>
          <p className="text-charcoal-400 text-sm max-w-lg">Seasonal ingredients. Meticulous preparation. Delivered to you.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="py-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between sticky top-16 z-30 bg-cream/95 backdrop-blur-sm">
          <CategoryFilter active={category} onSelect={setCategory} />
          <div className="w-full sm:w-72">
            <SearchBar value={search} onChange={setSearch} />
          </div>
        </div>

        {added && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
            <div className="flex items-center gap-2 bg-charcoal-900 text-white px-5 py-3 rounded-2xl shadow-elevated text-sm font-medium"
              style={{ animation: 'pageEnter 0.3s ease both' }}>
              <ShoppingCart size={16} />Added to cart!
            </div>
          </div>
        )}

        <div className="pb-16">
          {filtered.length === 0 ? (
            <EmptyState icon="🍽️" title="No dishes found"
              description={search ? `No results for "${search}"` : 'No items in this category'}
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map(item => (
                <MenuCard key={item.id} item={item} onAdd={handleAdd} />
              ))}
            </div>
          )}
        </div>
      </div>

      {isAuthenticated && itemCount > 0 && (
        <div className="fixed bottom-6 right-6 z-40">
          <button onClick={() => navigate('/cart')}
            className="flex items-center gap-3 bg-charcoal-900 text-white pl-5 pr-4 py-3.5 rounded-2xl shadow-elevated hover:bg-gold-500 transition-colors">
            <ShoppingCart size={18} />
            <span className="font-semibold text-sm">View Cart</span>
            <span className="w-6 h-6 bg-gold-500 group-hover:bg-white rounded-full text-xs font-bold flex items-center justify-center">
              {itemCount}
            </span>
          </button>
        </div>
      )}
    </div>
  )
}

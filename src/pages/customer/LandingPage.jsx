import { Link } from 'react-router-dom'
import { ArrowRight, Star, Clock, Truck, Shield } from 'lucide-react'
import { useMenu } from '../../context/MenuContext'
import { CATEGORIES } from '../../data/mockData'
import { formatCurrency } from '../../utils/formatters'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'

function FeatureCard({ icon: Icon, title, desc }) {
  return (
    <div className="flex gap-4">
      <div className="w-10 h-10 rounded-xl bg-gold-50 flex items-center justify-center flex-shrink-0">
        <Icon size={20} className="text-gold-600" />
      </div>
      <div>
        <p className="font-semibold text-charcoal-900 text-sm">{title}</p>
        <p className="text-sm text-charcoal-500 mt-0.5">{desc}</p>
      </div>
    </div>
  )
}

export default function LandingPage() {
  const { items } = useMenu()
  const { addItem } = useCart()
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const featured = items.filter(i => i.featured && i.available).slice(0, 3)

  const handleAdd = (item) => {
    if (!isAuthenticated) { navigate('/login'); return }
    addItem(item)
  }

  return (
    <div className="page-enter">
      <section className="relative overflow-hidden bg-charcoal-900 min-h-[90vh] flex items-center">
        <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=85"
          alt="Restaurant" className="absolute inset-0 w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-900 via-charcoal-900/80 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-24">
          <p className="text-gold-400 text-sm font-semibold tracking-widest uppercase mb-4">Egyptian Fine Dining · Delivered</p>
          <div className="flex items-baseline gap-4 mb-4">
            <h1 className="font-display text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.9]">Nour</h1>
            <span className="font-display text-4xl md:text-5xl text-gold-400">نور</span>
          </div>
          <p className="font-display text-2xl text-charcoal-300 italic mb-8">Craft. Taste. Delight.</p>
          <p className="text-charcoal-300 text-lg max-w-lg mb-10 leading-relaxed">
            Restaurant-quality dishes prepared by expert chefs, delivered to your door or ready for pickup in Cairo.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/menu"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gold-500 text-white rounded-xl font-semibold hover:bg-gold-600 transition-colors shadow-gold">
              Explore Menu <ArrowRight size={18} />
            </Link>
            {!isAuthenticated && (
              <Link to="/register"
                className="inline-flex items-center gap-2 px-8 py-4 border border-white/30 text-white rounded-xl font-semibold hover:bg-white/10 transition-colors">
                Create Account
              </Link>
            )}
          </div>
          <div className="mt-16 flex flex-wrap gap-8">
            {[{ label: '4.9', sub: 'Average Rating' }, { label: '12K+', sub: 'Happy Guests' }, { label: '45min', sub: 'Avg. Delivery' }].map(({ label, sub }) => (
              <div key={sub}>
                <p className="font-display text-3xl font-bold text-white">{label}</p>
                <p className="text-charcoal-400 text-sm">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {CATEGORIES.slice(0, 4).map(cat => (
            <Link key={cat.id} to={`/menu?category=${cat.id}`}
              className="group flex items-center gap-3 bg-white rounded-2xl px-5 py-4 shadow-card hover:shadow-elegant hover:border-gold-200 border border-transparent transition-all duration-200 card-hover">
              <span className="text-2xl">{cat.icon}</span>
              <span className="font-medium text-charcoal-800 text-sm group-hover:text-gold-600 transition-colors">{cat.label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-20">
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="text-gold-600 text-xs font-semibold tracking-widest uppercase mb-2">Chef's Selection</p>
            <h2 className="font-display text-4xl font-bold text-charcoal-900">Featured Dishes</h2>
          </div>
          <Link to="/menu" className="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-charcoal-600 hover:text-gold-600 transition-colors">
            View all <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map(item => (
            <div key={item.id} className="group bg-white rounded-2xl shadow-card overflow-hidden card-hover border border-charcoal-50">
              <div className="relative h-56 overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-display text-xl font-semibold text-charcoal-900">{item.name}</h3>
                  <span className="font-bold text-gold-600 text-lg ml-2 flex-shrink-0">{formatCurrency(item.price)}</span>
                </div>
                <p className="text-sm text-charcoal-500 leading-relaxed line-clamp-2 mb-5">{item.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-charcoal-400">
                    <Clock size={12} /><span>{item.prepTime} min</span>
                    <span className="ml-2 flex items-center gap-0.5"><Star size={12} className="text-gold-400" /> 4.9</span>
                  </div>
                  <button onClick={() => handleAdd(item)}
                    className="px-4 py-2 bg-charcoal-900 text-white text-xs font-semibold rounded-xl hover:bg-gold-500 transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ivory border-y border-charcoal-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
          <h2 className="font-display text-3xl font-bold text-charcoal-900 mb-10 text-center">Why Nour?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard icon={Star} title="Expert Chefs" desc="Dishes crafted by trained chefs with premium Egyptian and international ingredients" />
            <FeatureCard icon={Clock} title="Fast Delivery" desc="Average delivery under 45 minutes, guaranteed fresh across Cairo" />
            <FeatureCard icon={Truck} title="Free Pickup" desc="Skip the fee and collect at your convenience in Zamalek" />
            <FeatureCard icon={Shield} title="100% Satisfaction" desc="Not happy? We'll make it right, every time" />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-20 text-center">
        <p className="text-gold-600 text-xs font-semibold tracking-widest uppercase mb-3">Ready to order?</p>
        <h2 className="font-display text-5xl font-bold text-charcoal-900 mb-5">Experience dining, reimagined.</h2>
        <p className="text-charcoal-500 text-base max-w-xl mx-auto mb-8">Browse our full menu and place your first order in minutes.</p>
        <Link to="/menu"
          className="inline-flex items-center gap-2 px-10 py-4 bg-charcoal-900 text-white rounded-xl font-semibold hover:bg-gold-500 transition-colors text-base">
          Browse Full Menu <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  )
}

import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-charcoal-900 text-charcoal-400 font-body">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="font-display text-2xl font-bold text-white">Nour</span>
            <span className="text-gold-500 text-sm">نور</span>
          </div>
          <p className="text-sm leading-relaxed text-charcoal-500 max-w-xs">
            Egyptian fine dining experience, delivered to your door. Premium ingredients, expert preparation, authentic hospitality.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-widest uppercase text-charcoal-500 mb-4">Navigation</p>
          <div className="space-y-2">
            {[{ to: '/', label: 'Home' }, { to: '/menu', label: 'Menu' }, { to: '/about', label: 'About Project' }, { to: '/login', label: 'Sign In' }].map(({ to, label }) => (
              <Link key={to} to={to} className="block text-sm text-charcoal-400 hover:text-white transition-colors">{label}</Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-widest uppercase text-charcoal-500 mb-4">Contact</p>
          <div className="space-y-2 text-sm text-charcoal-500">
            <p>1 Tahrir Square, Cairo, Egypt</p>
            <p>+20 (2) 2736-0100</p>
            <p>hello@nour.eg</p>
          </div>
          <div className="mt-6 pt-6 border-t border-charcoal-800">
            <p className="text-xs text-charcoal-600 font-medium">DEPI Graduation Project</p>
            <p className="text-xs text-charcoal-600">Under Next Supervision · Built with React</p>
          </div>
        </div>
      </div>
      <div className="border-t border-charcoal-800 px-6 py-4">
        <p className="text-center text-xs text-charcoal-600">© {new Date().getFullYear()} Nour Restaurant. DEPI Graduation Project. All rights reserved.</p>
      </div>
    </footer>
  )
}

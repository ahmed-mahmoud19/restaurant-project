import { Link } from 'react-router-dom'
import { ArrowRight, Github, Code2, Users, Layers, ShieldCheck, ChefHat, LayoutDashboard, ShoppingCart, BookOpen } from 'lucide-react'

const TEAM_MODULES = [
  {
    member: 'Member 1', icon: ShieldCheck, color: 'bg-blue-50 text-blue-600 border-blue-100',
    title: 'Authentication & User Profiles',
    desc: 'Login, registration, JWT-simulated sessions, password reset flow, and full profile management with role-based access.',
  },
  {
    member: 'Member 2', icon: BookOpen, color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    title: 'Customer UI & Menu Browsing',
    desc: 'Landing page, responsive menu catalog, category filtering, live search, and dish detail cards with dietary tags.',
  },
  {
    member: 'Member 3', icon: ShoppingCart, color: 'bg-amber-50 text-amber-700 border-amber-100',
    title: 'Cart & Checkout Engine',
    desc: 'Global cart state, quantity controls, dynamic totals, checkout form validation, card input masking, and order submission.',
  },
  {
    member: 'Member 4', icon: ChefHat, color: 'bg-teal-50 text-teal-600 border-teal-100',
    title: 'Kitchen Display System (KDS)',
    desc: 'Real-time simulated live dashboard with Kanban-style columns, order timers, urgency alerts, and one-click status progression.',
  },
  {
    member: 'Member 5', icon: LayoutDashboard, color: 'bg-purple-50 text-purple-600 border-purple-100',
    title: 'Admin Orders & Disputes',
    desc: 'Secure admin view of all orders, revenue stats, status editing, and a full customer dispute resolution workflow.',
  },
  {
    member: 'Member 6', icon: Layers, color: 'bg-rose-50 text-rose-600 border-rose-100',
    title: 'Menu & Inventory Control',
    desc: 'Full CRUD for dishes: add, edit, delete, toggle availability, image preview, dietary tag management, and featured flags.',
  },
  {
    member: 'Member 7 (Team Lead)', icon: Code2, color: 'bg-gold-50 text-gold-700 border-gold-100',
    title: 'Core Architecture & Routing',
    desc: 'App root, React Router v6 setup, all four Context API stores (Auth, Menu, Cart, Orders), layouts, shared components, and utility functions.',
  },
]

const TECH_STACK = [
  { name: 'React 18', desc: 'UI framework with hooks and functional components' },
  { name: 'React Router v6', desc: 'Client-side routing with protected routes' },
  { name: 'Context API', desc: 'Global state management across all modules' },
  { name: 'Tailwind CSS v3', desc: 'Utility-first styling with custom design tokens' },
  { name: 'Vite', desc: 'Next-gen build tool for fast development' },
  { name: 'Lucide React', desc: 'Consistent icon library used throughout' },
  { name: 'LocalStorage', desc: 'Persistent data simulation without a backend' },
]

export default function ProjectIntroPage() {
  return (
    <div className="min-h-screen bg-cream page-enter">
      <section className="relative bg-charcoal-900 overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 25% 50%, #C8973F 0%, transparent 50%), radial-gradient(circle at 75% 20%, #E5BE55 0%, transparent 40%)' }} />
        <div className="relative max-w-5xl mx-auto px-6 py-24 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold-500/20 border border-gold-500/30 rounded-full text-gold-400 text-xs font-semibold tracking-widest uppercase mb-8">
            DEPI Graduation Project · 2025
          </div>
          <h1 className="font-display text-6xl md:text-7xl font-bold text-white mb-4 leading-tight">
            Nour <span className="text-gold-400">نور</span>
          </h1>
          <p className="font-display text-2xl text-charcoal-300 italic mb-6">Online Restaurant Ordering & Management System</p>
          <p className="text-charcoal-400 text-base max-w-2xl mx-auto leading-relaxed mb-4">
            A full-featured, production-grade restaurant platform built entirely with React — covering customer ordering, kitchen operations, and admin management. Delivered as a graduation capstone for the Digital Egypt Pioneers Initiative (DEPI), under the supervision of Next.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 mt-10">
            <Link to="/menu"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gold-500 text-white rounded-xl font-semibold hover:bg-gold-600 transition-colors text-sm">
              Try the App <ArrowRight size={16} />
            </Link>
            <Link to="/login"
              className="inline-flex items-center gap-2 px-6 py-3 border border-charcoal-600 text-charcoal-300 rounded-xl font-semibold hover:bg-charcoal-800 transition-colors text-sm">
              Sign In to Demo
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-ivory border-y border-charcoal-100">
        <div className="max-w-5xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="font-display text-5xl font-bold text-charcoal-900">7</p>
              <p className="text-charcoal-500 text-sm mt-1 font-medium">Team Members</p>
              <p className="text-charcoal-400 text-xs mt-0.5">Each owning a distinct module</p>
            </div>
            <div>
              <p className="font-display text-5xl font-bold text-charcoal-900">47</p>
              <p className="text-charcoal-500 text-sm mt-1 font-medium">React Source Files</p>
              <p className="text-charcoal-400 text-xs mt-0.5">Zero comments, fully production-ready</p>
            </div>
            <div>
              <p className="font-display text-5xl font-bold text-charcoal-900">100%</p>
              <p className="text-charcoal-500 text-sm mt-1 font-medium">React Frontend</p>
              <p className="text-charcoal-400 text-xs mt-0.5">No backend — Context API + LocalStorage</p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="mb-12 text-center">
          <p className="text-gold-600 text-xs font-semibold tracking-widest uppercase mb-3">About</p>
          <h2 className="font-display text-4xl font-bold text-charcoal-900 mb-4">The Project</h2>
          <p className="text-charcoal-500 text-base max-w-3xl mx-auto leading-relaxed">
            Nour is a simulation of a real-world restaurant ordering and management platform. It demonstrates the full lifecycle of a food order — from menu browsing and checkout, to kitchen preparation and admin analytics. The project was architected with a clear separation of concerns across seven independent modules, each assigned to one team member for individual development and ownership.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-4">
          <div className="bg-white rounded-2xl shadow-card p-6 border border-charcoal-50">
            <h3 className="font-display text-xl font-semibold text-charcoal-900 mb-3">DEPI</h3>
            <p className="text-charcoal-500 text-sm leading-relaxed">
              The Digital Egypt Pioneers Initiative (DEPI) is a national program by Egypt's Ministry of Communications and Information Technology (MCIT), aimed at training thousands of Egyptian youth in digital and technology skills. This project is a graduation deliverable under the DEPI program's software development track.
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-card p-6 border border-charcoal-50">
            <h3 className="font-display text-xl font-semibold text-charcoal-900 mb-3">Next Supervision</h3>
            <p className="text-charcoal-500 text-sm leading-relaxed">
              Development was carried out under the technical guidance and supervision of Next, an Egyptian technology education provider that partnered with DEPI to deliver industry-standard software engineering training. The team received mentorship on architecture, React best practices, state management patterns, and production-ready code standards.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-charcoal-900 py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-gold-400 text-xs font-semibold tracking-widest uppercase mb-3">Architecture</p>
            <h2 className="font-display text-4xl font-bold text-white mb-4">7 Modules · 7 Members</h2>
            <p className="text-charcoal-400 text-sm max-w-xl mx-auto">Each team member independently developed and owns one vertical slice of the application.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TEAM_MODULES.map(({ member, icon: Icon, color, title, desc }) => (
              <div key={member} className={`bg-charcoal-800 border border-charcoal-700 rounded-2xl p-6 ${member.includes('Lead') ? 'md:col-span-2' : ''}`}>
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center flex-shrink-0 ${color}`}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-charcoal-500 font-medium mb-1">{member}</p>
                    <h3 className="font-semibold text-white text-sm mb-2">{title}</h3>
                    <p className="text-charcoal-400 text-xs leading-relaxed">{desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <p className="text-gold-600 text-xs font-semibold tracking-widest uppercase mb-3">Stack</p>
          <h2 className="font-display text-4xl font-bold text-charcoal-900">Technology Used</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TECH_STACK.map(({ name, desc }) => (
            <div key={name} className="bg-white border border-charcoal-100 rounded-2xl p-5 shadow-card">
              <div className="w-8 h-8 rounded-lg bg-gold-50 flex items-center justify-center mb-3">
                <Code2 size={16} className="text-gold-600" />
              </div>
              <p className="font-semibold text-charcoal-900 text-sm">{name}</p>
              <p className="text-charcoal-400 text-xs mt-1 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gold-500">
        <div className="max-w-5xl mx-auto px-6 py-16 text-center">
          <h2 className="font-display text-4xl font-bold text-white mb-4">Ready to explore?</h2>
          <p className="text-white/80 text-sm mb-8 max-w-md mx-auto">Sign in with a demo account to experience all three roles: Customer, Kitchen Staff, and Admin.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/login"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-gold-700 rounded-xl font-bold hover:bg-gold-50 transition-colors text-sm">
              Enter Demo <ArrowRight size={16} />
            </Link>
            <Link to="/"
              className="inline-flex items-center gap-2 px-8 py-3.5 border border-white/40 text-white rounded-xl font-semibold hover:bg-white/10 transition-colors text-sm">
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

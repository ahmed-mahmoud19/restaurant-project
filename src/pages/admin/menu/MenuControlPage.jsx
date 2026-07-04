import { useState, useMemo } from 'react'
import { Plus, Search, Pencil, Trash2, ToggleLeft, ToggleRight, Filter } from 'lucide-react'
import { useMenu } from '../../../context/MenuContext'
import { formatCurrency } from '../../../utils/formatters'
import { CATEGORIES } from '../../../data/mockData'
import Modal from '../../../components/Modal'
import Button from '../../../components/Button'
import Badge from '../../../components/Badge'
import MenuItemForm from './MenuItemForm'

function ConfirmModal({ isOpen, onClose, onConfirm, title, message }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm">
      <p className="text-sm text-charcoal-600 mb-6">{message}</p>
      <div className="flex gap-3">
        <Button variant="danger" size="md" onClick={onConfirm} className="flex-1">Delete</Button>
        <Button variant="outline" size="md" onClick={onClose} className="flex-1">Cancel</Button>
      </div>
    </Modal>
  )
}

export default function MenuControlPage() {
  const { items, addItem, updateItem, deleteItem, toggleAvailability } = useMenu()
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [showAddModal, setShowAddModal] = useState(false)
  const [editItem, setEditItem] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const filtered = useMemo(() => {
    return items.filter(i => {
      const matchSearch = !search || i.name.toLowerCase().includes(search.toLowerCase())
      const matchCat = !categoryFilter || i.category === categoryFilter
      return matchSearch && matchCat
    })
  }, [items, search, categoryFilter])

  const handleAdd = (data) => { addItem(data); setShowAddModal(false) }
  const handleUpdate = (data) => { updateItem({ ...editItem, ...data }); setEditItem(null) }
  const handleDelete = () => { deleteItem(deleteTarget.id); setDeleteTarget(null) }

  const stats = useMemo(() => ({
    total: items.length,
    available: items.filter(i => i.available).length,
    unavailable: items.filter(i => !i.available).length,
    featured: items.filter(i => i.featured).length,
  }), [items])

  return (
    <div className="page-enter space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">Menu & Inventory</h1>
          <p className="text-charcoal-400 text-sm mt-1">{stats.total} dishes · {stats.available} available · {stats.unavailable} unavailable</p>
        </div>
        <Button onClick={() => setShowAddModal(true)} size="md">
          <Plus size={16} />Add Dish
        </Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Dishes', value: stats.total, accent: 'text-charcoal-300' },
          { label: 'Available', value: stats.available, accent: 'text-emerald-400' },
          { label: 'Unavailable', value: stats.unavailable, accent: 'text-red-400' },
          { label: 'Featured', value: stats.featured, accent: 'text-gold-400' },
        ].map(({ label, value, accent }) => (
          <div key={label} className="bg-charcoal-700 rounded-2xl p-4 border border-charcoal-600">
            <p className={`font-display text-3xl font-bold ${accent}`}>{value}</p>
            <p className="text-charcoal-400 text-xs mt-1">{label}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal-400 pointer-events-none" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search dishes..."
            className="w-full pl-10 pr-4 py-3 bg-charcoal-700 border border-charcoal-600 rounded-xl text-white text-sm placeholder:text-charcoal-500 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent" />
        </div>
        <div className="relative">
          <Filter size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal-400 pointer-events-none" />
          <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}
            className="pl-10 pr-8 py-3 bg-charcoal-700 border border-charcoal-600 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-gold-400 appearance-none">
            <option value="">All Categories</option>
            {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
          </select>
        </div>
      </div>

      <div className="bg-charcoal-700 rounded-2xl border border-charcoal-600 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-charcoal-600">
                {['Dish', 'Category', 'Price', 'Prep', 'Tags', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left px-5 py-4 text-xs font-semibold text-charcoal-400 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-charcoal-600">
              {filtered.map(item => (
                <tr key={item.id} className="hover:bg-charcoal-600/40 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-semibold text-white text-sm">{item.name}</p>
                        {item.featured && <p className="text-gold-400 text-xs">★ Featured</p>}
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-charcoal-300 capitalize">{item.category}</td>
                  <td className="px-5 py-4 font-bold text-white">{formatCurrency(item.price)}</td>
                  <td className="px-5 py-4 text-charcoal-400">{item.prepTime}m</td>
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap gap-1">
                      {item.tags?.map(t => (
                        <span key={t} className="px-1.5 py-0.5 bg-charcoal-600 text-charcoal-300 rounded text-xs capitalize">{t}</span>
                      ))}
                      {(!item.tags || item.tags.length === 0) && <span className="text-charcoal-600 text-xs">—</span>}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <Badge variant={item.available ? 'available' : 'unavailable'} label={item.available ? 'Available' : 'Unavailable'} />
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button onClick={() => toggleAvailability(item.id)} title="Toggle availability"
                        className="p-1.5 rounded-lg text-charcoal-400 hover:text-white hover:bg-charcoal-600 transition-colors">
                        {item.available ? <ToggleRight size={18} className="text-emerald-400" /> : <ToggleLeft size={18} />}
                      </button>
                      <button onClick={() => setEditItem(item)} title="Edit"
                        className="p-1.5 rounded-lg text-charcoal-400 hover:text-white hover:bg-charcoal-600 transition-colors">
                        <Pencil size={15} />
                      </button>
                      <button onClick={() => setDeleteTarget(item)} title="Delete"
                        className="p-1.5 rounded-lg text-charcoal-400 hover:text-red-400 hover:bg-red-500/10 transition-colors">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="py-16 text-center text-charcoal-500 text-sm">No dishes found</div>
          )}
        </div>
      </div>

      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add New Dish" size="lg">
        <MenuItemForm onSubmit={handleAdd} onCancel={() => setShowAddModal(false)} />
      </Modal>

      <Modal isOpen={!!editItem} onClose={() => setEditItem(null)} title="Edit Dish" size="lg">
        {editItem && (
          <MenuItemForm initialData={editItem} onSubmit={handleUpdate} onCancel={() => setEditItem(null)} />
        )}
      </Modal>

      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Dish"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This cannot be undone.`}
      />
    </div>
  )
}

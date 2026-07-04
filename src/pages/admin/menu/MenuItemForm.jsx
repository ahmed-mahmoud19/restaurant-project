import { useState } from 'react'
import { CATEGORIES } from '../../../data/mockData'
import Input from '../../../components/Input'
import Button from '../../../components/Button'
import { validateRequired } from '../../../utils/validators'

const TAGS = ['vegetarian', 'vegan', 'gluten-free', 'seafood']

export default function MenuItemForm({ initialData, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    name:        initialData?.name        ?? '',
    description: initialData?.description ?? '',
    price:       initialData?.price       != null ? String(initialData.price)    : '',
    category:    initialData?.category    ?? 'mains',
    image:       initialData?.image       ?? '',
    prepTime:    initialData?.prepTime    != null ? String(initialData.prepTime) : '',
    calories:    initialData?.calories    != null ? String(initialData.calories) : '',
    tags:        initialData?.tags        ?? [],
    featured:    initialData?.featured    ?? false,
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const setField = (k, v) => {
    setForm(f => ({ ...f, [k]: v }))
    setErrors(e => ({ ...e, [k]: '' }))
  }

  const toggleTag = (tag) =>
    setForm(f => ({
      ...f,
      tags: f.tags.includes(tag) ? f.tags.filter(t => t !== tag) : [...f.tags, tag],
    }))

  const validate = () => {
    const e = {}
    const ne = validateRequired(form.name, 'Name')
    if (ne) e.name = ne
    const de = validateRequired(form.description, 'Description')
    if (de) e.description = de
    if (!form.price || isNaN(Number(form.price)) || Number(form.price) <= 0)
      e.price = 'Enter a valid price'
    if (!form.image) e.image = 'Image URL is required'
    return e
  }

  const handleSubmit = async (ev) => {
    ev.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 500))
    onSubmit({
      ...form,
      price:    parseFloat(form.price),
      prepTime: parseInt(form.prepTime)  || 15,
      calories: parseInt(form.calories)  || 0,
    })
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <Input
            label="Dish Name"
            value={form.name}
            onChange={e => setField('name', e.target.value)}
            error={errors.name}
            placeholder="e.g. Truffle Risotto"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="text-sm font-medium text-charcoal-700 mb-1.5 block">
            Description
          </label>
          <textarea
            value={form.description}
            onChange={e => setField('description', e.target.value)}
            rows={3}
            placeholder="Describe the dish, ingredients, and preparation..."
            className={`w-full px-4 py-3 rounded-xl border text-sm font-body bg-white focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent placeholder:text-charcoal-300 resize-none transition-all ${
              errors.description ? 'border-red-400 bg-red-50' : 'border-charcoal-200'
            }`}
          />
          {errors.description && (
            <p className="text-xs text-red-500 mt-1">{errors.description}</p>
          )}
        </div>

        <div>
          <label className="text-sm font-medium text-charcoal-700 mb-1.5 block">
            Category
          </label>
          <select
            value={form.category}
            onChange={e => setField('category', e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-charcoal-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent"
          >
            {CATEGORIES.map(c => (
              <option key={c.id} value={c.id}>{c.label}</option>
            ))}
          </select>
        </div>

        <Input
          label="Price (USD)"
          type="number"
          min="0"
          step="0.01"
          value={form.price}
          onChange={e => setField('price', e.target.value)}
          error={errors.price}
          placeholder="0.00"
        />

        <Input
          label="Prep Time (min)"
          type="number"
          min="1"
          value={form.prepTime}
          onChange={e => setField('prepTime', e.target.value)}
          placeholder="15"
        />

        <Input
          label="Calories"
          type="number"
          min="0"
          value={form.calories}
          onChange={e => setField('calories', e.target.value)}
          placeholder="0"
        />

        <div className="sm:col-span-2">
          <Input
            label="Image URL"
            value={form.image}
            onChange={e => setField('image', e.target.value)}
            error={errors.image}
            placeholder="https://images.unsplash.com/..."
          />
        </div>
      </div>

      {form.image && (
        <div className="h-40 rounded-xl overflow-hidden bg-charcoal-100">
          <img
            src={form.image}
            alt="Preview"
            className="w-full h-full object-cover"
            onError={ev => {
              ev.target.src =
                'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=60'
            }}
          />
        </div>
      )}

      <div>
        <label className="text-sm font-medium text-charcoal-700 mb-3 block">
          Dietary Tags
        </label>
        <div className="flex flex-wrap gap-2">
          {TAGS.map(tag => (
            <button
              key={tag}
              type="button"
              onClick={() => toggleTag(tag)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold border-2 capitalize transition-all ${
                form.tags.includes(tag)
                  ? 'border-gold-500 bg-gold-50 text-gold-700'
                  : 'border-charcoal-200 text-charcoal-600 hover:border-charcoal-300'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <input
          id="featured-toggle"
          type="checkbox"
          checked={form.featured}
          onChange={e => setField('featured', e.target.checked)}
          className="w-4 h-4 rounded accent-yellow-600 cursor-pointer"
        />
        <label
          htmlFor="featured-toggle"
          className="text-sm font-medium text-charcoal-700 cursor-pointer"
        >
          Mark as featured dish
        </label>
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="submit" loading={loading} size="md">
          {initialData ? 'Save Changes' : 'Add Dish'}
        </Button>
        <Button type="button" variant="outline" size="md" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  )
}
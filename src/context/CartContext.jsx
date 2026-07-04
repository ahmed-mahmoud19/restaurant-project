import { createContext, useContext, useReducer, useEffect } from 'react'

const CartContext = createContext(null)

function reducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const exists = state.find(i => i.id === action.item.id)
      if (exists) return state.map(i => i.id === action.item.id ? { ...i, qty: i.qty + 1 } : i)
      return [...state, { ...action.item, qty: 1 }]
    }
    case 'REMOVE': return state.filter(i => i.id !== action.id)
    case 'SET_QTY': return state.map(i => i.id === action.id ? { ...i, qty: action.qty } : i)
    case 'CLEAR': return []
    case 'HYDRATE': return action.items
    default: return state
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, [])

  useEffect(() => {
    const stored = localStorage.getItem('rms_cart')
    if (stored) dispatch({ type: 'HYDRATE', items: JSON.parse(stored) })
  }, [])

  useEffect(() => {
    localStorage.setItem('rms_cart', JSON.stringify(items))
  }, [items])

  const addItem = (item) => dispatch({ type: 'ADD', item })
  const removeItem = (id) => dispatch({ type: 'REMOVE', id })
  const setQty = (id, qty) => dispatch({ type: 'SET_QTY', id, qty })
  const clearCart = () => dispatch({ type: 'CLEAR' })

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0)
  const itemCount = items.reduce((sum, i) => sum + i.qty, 0)

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, setQty, clearCart, subtotal, itemCount }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}

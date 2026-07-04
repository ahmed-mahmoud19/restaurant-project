import { createContext, useContext, useReducer, useEffect } from 'react'
import { MENU_ITEMS } from '../data/mockData'

const MenuContext = createContext(null)

function reducer(state, action) {
  switch (action.type) {
    case 'SET': return action.items
    case 'ADD': return [action.item, ...state]
    case 'UPDATE': return state.map(i => i.id === action.item.id ? action.item : i)
    case 'DELETE': return state.filter(i => i.id !== action.id)
    case 'TOGGLE': return state.map(i => i.id === action.id ? { ...i, available: !i.available } : i)
    default: return state
  }
}

export function MenuProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, [])

  useEffect(() => {
    const stored = localStorage.getItem('rms_menu')
    dispatch({ type: 'SET', items: stored ? JSON.parse(stored) : MENU_ITEMS })
  }, [])

  const persist = (newItems) => localStorage.setItem('rms_menu', JSON.stringify(newItems))

  const addItem = (item) => {
    const newItem = { ...item, id: 'mi-' + crypto.randomUUID().slice(0, 8), available: true }
    dispatch({ type: 'ADD', item: newItem })
    const updated = [newItem, ...items]
    persist(updated)
  }

  const updateItem = (item) => {
    dispatch({ type: 'UPDATE', item })
    persist(items.map(i => i.id === item.id ? item : i))
  }

  const deleteItem = (id) => {
    dispatch({ type: 'DELETE', id })
    persist(items.filter(i => i.id !== id))
  }

  const toggleAvailability = (id) => {
    const updated = items.map(i => i.id === id ? { ...i, available: !i.available } : i)
    dispatch({ type: 'TOGGLE', id })
    persist(updated)
  }

  return (
    <MenuContext.Provider value={{ items, addItem, updateItem, deleteItem, toggleAvailability }}>
      {children}
    </MenuContext.Provider>
  )
}

export function useMenu() {
  const ctx = useContext(MenuContext)
  if (!ctx) throw new Error('useMenu must be used within MenuProvider')
  return ctx
}

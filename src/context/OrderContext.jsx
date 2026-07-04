import { createContext, useContext, useReducer, useEffect } from 'react'
import { generateOrderNumber } from '../utils/formatters'

const OrderContext = createContext(null)

function reducer(state, action) {
  switch (action.type) {
    case 'SET': return action.orders
    case 'ADD': return [action.order, ...state]
    case 'UPDATE_STATUS':
      return state.map(o => o.id === action.id
        ? { ...o, status: action.status, updatedAt: new Date().toISOString() }
        : o)
    case 'UPDATE_DISPUTE':
      return state.map(o => o.id === action.id ? { ...o, dispute: action.dispute } : o)
    default: return state
  }
}

export function OrderProvider({ children }) {
  const [orders, dispatch] = useReducer(reducer, [])

  useEffect(() => {
    const stored = localStorage.getItem('rms_orders')
    dispatch({ type: 'SET', orders: stored ? JSON.parse(stored) : [] })
  }, [])

  const persist = (list) => localStorage.setItem('rms_orders', JSON.stringify(list))

  const placeOrder = (data) => {
    const order = {
      id: 'ord-' + crypto.randomUUID().slice(0, 8),
      orderNumber: generateOrderNumber(),
      ...data,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      dispute: null,
    }
    const updated = [order, ...orders]
    dispatch({ type: 'ADD', order })
    persist(updated)
    return order
  }

  const updateStatus = (id, status) => {
    dispatch({ type: 'UPDATE_STATUS', id, status })
    const updated = orders.map(o => o.id === id
      ? { ...o, status, updatedAt: new Date().toISOString() }
      : o)
    persist(updated)
  }

  const updateDispute = (id, dispute) => {
    dispatch({ type: 'UPDATE_DISPUTE', id, dispute })
    const updated = orders.map(o => o.id === id ? { ...o, dispute } : o)
    persist(updated)
  }

  const refreshOrders = () => {
    const stored = localStorage.getItem('rms_orders')
    dispatch({ type: 'SET', orders: stored ? JSON.parse(stored) : [] })
  }

  return (
    <OrderContext.Provider value={{ orders, placeOrder, updateStatus, updateDispute, refreshOrders }}>
      {children}
    </OrderContext.Provider>
  )
}

export function useOrders() {
  const ctx = useContext(OrderContext)
  if (!ctx) throw new Error('useOrders must be used within OrderProvider')
  return ctx
}

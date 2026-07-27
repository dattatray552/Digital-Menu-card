import { createContext, useContext, useEffect, useState } from 'react'

const OrderContext = createContext()

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('dmp_orders')
    return saved ? JSON.parse(saved) : []
  })
  

  useEffect(() => { localStorage.setItem('dmp_orders', JSON.stringify(orders)) }, [orders])

  const addOrder = (order) => {
  const taxRate = 0.05
  
  const subTotal = order.items.reduce((s, i) => s + i.price * i.qty, 0)
  const tax = +(subTotal * taxRate).toFixed(2)
  const grandTotal = +(subTotal + tax).toFixed(2)
  const newOrder = {
    id: 'ORD' + Date.now(),
    ...order,
    subTotal,
    tax,
    grandTotal,
    date: new Date().toISOString(),
    status: 'Pending',   // 👈 ye change kiya
  }
  setOrders(prev => [newOrder, ...prev])
  return newOrder
}

  const deleteOrder = (id) => setOrders(prev => prev.filter(o => o.id !== id))

  const updateOrderStatus = (id, status) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o))
  }

  const clearAllOrders = () => setOrders([])

  return (
    <OrderContext.Provider value={{ orders, addOrder, deleteOrder, updateOrderStatus, clearAllOrders }}>
      {children}
    </OrderContext.Provider>
  )
}

export const useOrders = () => useContext(OrderContext)

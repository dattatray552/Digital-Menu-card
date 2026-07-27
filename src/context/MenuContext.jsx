import { createContext, useContext, useEffect, useState } from 'react'

const MenuContext = createContext()

const defaultCategories = ['Starters', 'Main Course', 'Beverages', 'Desserts', 'Pizza']

const defaultItems = [
  { id: 1, name: 'Paneer Tikka', category: 'Starters', price: 220, desc: 'Smoky grilled cottage cheese with spices', img: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500', available: true, veg: true },
  { id: 2, name: 'Chicken Wings', category: 'Starters', price: 280, desc: 'Crispy fried wings tossed in peri-peri', img: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500', available: true, veg: false },
  { id: 3, name: 'Butter Chicken', category: 'Main Course', price: 340, desc: 'Rich tomato gravy with tender chicken', img: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=500', available: true, veg: false },
  { id: 4, name: 'Paneer Butter Masala', category: 'Main Course', price: 280, desc: 'Cottage cheese in creamy tomato sauce', img: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500', available: true, veg: true },
  { id: 5, name: 'Margherita Pizza', category: 'Pizza', price: 250, desc: 'Classic cheese & basil on thin crust', img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500', available: true, veg: true },
  { id: 6, name: 'Pepperoni Pizza', category: 'Pizza', price: 320, desc: 'Loaded with spicy pepperoni & cheese', img: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500', available: true, veg: false },
  { id: 7, name: 'Cold Coffee', category: 'Beverages', price: 120, desc: 'Chilled coffee blended with ice cream', img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500', available: true, veg: true },
  { id: 8, name: 'Fresh Lime Soda', category: 'Beverages', price: 80, desc: 'Refreshing lime soda, sweet or salted', img: 'https://images.unsplash.com/photo-1437418747212-8d9709afab22?w=500', available: true, veg: true },
  { id: 9, name: 'Chocolate Brownie', category: 'Desserts', price: 150, desc: 'Warm brownie with vanilla ice cream', img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500', available: true, veg: true },
  { id: 10, name: 'Gulab Jamun', category: 'Desserts', price: 100, desc: 'Soft milk dumplings in sugar syrup', img: 'https://thumbs.dreamstime.com/b/gulab-jamun-indian-dessert-deep-fried-dough-balls-soaked-sugar-syrup-flavored-rose-water-cardamom-presence-329117459.jpg', available: true, veg: true },
]

export function MenuProvider({ children }) {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('dmp_items')
    return saved ? JSON.parse(saved) : defaultItems
  })
  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem('dmp_categories')
    return saved ? JSON.parse(saved) : defaultCategories
  })
  const [restaurant, setRestaurant] = useState(() => {
    const saved = localStorage.getItem('dmp_restaurant')
    return saved ? JSON.parse(saved) : { name: 'Spice Garden', tagline: 'Authentic Flavours, Delivered Fresh', gstNo: '27ABCDE1234F1Z5', phone: '+91 8482997885', address: 'Shop 12, MG Road, Pune' }
  })

  useEffect(() => { localStorage.setItem('dmp_items', JSON.stringify(items)) }, [items])
  useEffect(() => { localStorage.setItem('dmp_categories', JSON.stringify(categories)) }, [categories])
  useEffect(() => { localStorage.setItem('dmp_restaurant', JSON.stringify(restaurant)) }, [restaurant])

  const addItem = (item) => {
    const newItem = { ...item, id: Date.now() }
    setItems(prev => [...prev, newItem])
  }

  const updateItem = (id, updates) => {
    setItems(prev => prev.map(it => it.id === id ? { ...it, ...updates } : it))
  }

  const deleteItem = (id) => {
    setItems(prev => prev.filter(it => it.id !== id))
  }

  const toggleAvailability = (id) => {
    setItems(prev => prev.map(it => it.id === id ? { ...it, available: !it.available } : it))
  }

  const addCategory = (name) => {
    if (name && !categories.includes(name)) setCategories(prev => [...prev, name])
  }

  const deleteCategory = (name) => {
    setCategories(prev => prev.filter(c => c !== name))
  }

  return (
    <MenuContext.Provider value={{
      items, categories, restaurant, setRestaurant,
      addItem, updateItem, deleteItem, toggleAvailability,
      addCategory, deleteCategory
    }}>
      {children}
    </MenuContext.Provider>
  )
}

export const useMenu = () => useContext(MenuContext)

import { useState, useMemo } from 'react'
import { useMenu } from '../context/MenuContext.jsx'
import { useCart } from '../context/CartContext.jsx'
import { Link } from 'react-router-dom'

export default function Menu() {
  const { items, categories } = useMenu()
  const { addToCart, cart } = useCart()
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [vegOnly, setVegOnly] = useState(false)
  const [toast, setToast] = useState('')

  const filtered = useMemo(() => {
    return items.filter(item => {
      if (!item.available) return false
      if (activeCategory !== 'All' && item.category !== activeCategory) return false
      if (vegOnly && !item.veg) return false
      if (search && !item.name.toLowerCase().includes(search.toLowerCase())) return false
      return true
    })
  }, [items, activeCategory, vegOnly, search])

  const handleAdd = (item) => {
    addToCart(item)
    setToast(`${item.name} added to cart`)
    setTimeout(() => setToast(''), 1500)
  }

  const getQtyInCart = (id) => cart.find(c => c.id === id)?.qty || 0

  return (
    <div className="menu-page">
      <div className="menu-header">
        <h1>Our Menu</h1>
        <input
          className="search-input"
          placeholder="Search dishes..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="filters-row">
        <div className="category-pills">
          <button
            className={`pill ${activeCategory === 'All' ? 'active' : ''}`}
            onClick={() => setActiveCategory('All')}
          >All</button>
          {categories.map(cat => (
            <button
              key={cat}
              className={`pill ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >{cat}</button>
          ))}
        </div>
        <label className="veg-toggle">
          <input type="checkbox" checked={vegOnly} onChange={e => setVegOnly(e.target.checked)} />
          🟢 Veg Only
        </label>
      </div>

      <div className="menu-grid">
        {filtered.length === 0 && <p className="empty-state">No items found.</p>}
        {filtered.map(item => (
          <div className="menu-card" key={item.id}>
            <div className="menu-card-img">
              <img src={item.img} alt={item.name} />
              <span className={`veg-dot ${item.veg ? 'veg' : 'nonveg'}`} />
            </div>
            <div className="menu-card-body">
              <div className="menu-card-top">
                <h3>{item.name}</h3>
                <span className="price">₹{item.price}</span>
              </div>
              <p className="desc">{item.desc}</p>
              <div className="menu-card-cat">{item.category}</div>
              {getQtyInCart(item.id) > 0 ? (
                <button className="btn-added" onClick={() => handleAdd(item)}>
                  In Cart: {getQtyInCart(item.id)} ➕
                </button>
              ) : (
                <button className="btn-add" onClick={() => handleAdd(item)}>Add to Cart</button>
              )}
            </div>
          </div>
        ))}
      </div>

      {toast && <div className="toast">{toast}</div>}
      <Link to="/cart" className="floating-cart">🛒 View Cart</Link>
    </div>
  )
}

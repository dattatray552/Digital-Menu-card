import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useMenu } from '../context/MenuContext.jsx'

export default function Navbar() {
  const { itemCount } = useCart()
  const { restaurant } = useMenu()
  const navigate = useNavigate()
  const location = useLocation()
  const isAdmin = sessionStorage.getItem('dmp_admin') === 'true'
  const isDashboard = location.pathname.startsWith('/dashboard')

  if (isDashboard) return null

  const logout = () => {
    sessionStorage.removeItem('dmp_admin')
    navigate('/')
  }

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        <span className="brand-icon">🍽️</span>
        <span>{restaurant.name}</span>
      </Link>
      <div className="nav-links">
        <Link to="/menu">Menu</Link>
        <Link to="/cart" className="cart-link">
          🛒 Cart {itemCount > 0 && <span className="badge">{itemCount}</span>}
        </Link>
        {isAdmin ? (
          <>
            <Link to="/dashboard" className="admin-link">Dashboard</Link>
            <button className="btn-ghost" onClick={logout}>Logout</button>
          </>
        ) : (
          <Link to="/login" className="admin-link">Admin</Link>
        )}
      </div>
    </nav>
  )
}

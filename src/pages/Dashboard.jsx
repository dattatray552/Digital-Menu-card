import { Routes, Route, NavLink, useNavigate } from 'react-router-dom'
import DashOverview from '../components/dashboard/DashOverview.jsx'
import DashItems from '../components/dashboard/DashItems.jsx'
import DashOrders from '../components/dashboard/DashOrders.jsx'
import DashCategories from '../components/dashboard/DashCategories.jsx'
import DashSettings from '../components/dashboard/DashSettings.jsx'

export default function Dashboard() {
  const navigate = useNavigate()

  const logout = () => {
    sessionStorage.removeItem('dmp_admin')
    navigate('/')
  }

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2 className="sidebar-logo">🍽️ Admin Panel</h2>
        <nav>
          <NavLink to="/dashboard" end>📊 Overview</NavLink>
          <NavLink to="/dashboard/items">🍔 Menu Items</NavLink>
          <NavLink to="/dashboard/categories">🏷️ Categories</NavLink>
          <NavLink to="/dashboard/orders">🧾 Orders & Receipts</NavLink>
          <NavLink to="/dashboard/settings">⚙️ Settings</NavLink>
        </nav>
        <button className="btn-ghost sidebar-logout" onClick={logout}>🚪 Logout</button>
        <button className="btn-ghost" onClick={() => navigate('/')}>🏠 View Site</button>
      </aside>
      <main className="dashboard-content">
        <Routes>
          <Route index element={<DashOverview />} />
          <Route path="items" element={<DashItems />} />
          <Route path="categories" element={<DashCategories />} />
          <Route path="orders" element={<DashOrders />} />
          <Route path="settings" element={<DashSettings />} />
        </Routes>
      </main>
    </div>
  )
}

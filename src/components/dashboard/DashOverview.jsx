import { useMemo } from 'react'
import { useOrders } from '../../context/OrderContext.jsx'
import { useMenu } from '../../context/MenuContext.jsx'

export default function DashOverview() {
  const { orders } = useOrders()
  const { items } = useMenu()

  const stats = useMemo(() => {
    const totalRevenue = orders.reduce((s, o) => s + o.grandTotal, 0)
    const totalOrders = orders.length
    const avgOrder = totalOrders ? (totalRevenue / totalOrders) : 0

    const itemCount = {}
    orders.forEach(o => o.items.forEach(it => {
      itemCount[it.name] = (itemCount[it.name] || 0) + it.qty
    }))
    const topItems = Object.entries(itemCount).sort((a, b) => b[1] - a[1]).slice(0, 5)

    const today = new Date().toDateString()
    const todayOrders = orders.filter(o => new Date(o.date).toDateString() === today)
    const todayRevenue = todayOrders.reduce((s, o) => s + o.grandTotal, 0)

    return { totalRevenue, totalOrders, avgOrder, topItems, todayOrders: todayOrders.length, todayRevenue }
  }, [orders])

  return (
    <div className="dash-overview">
      <h1>Dashboard Overview</h1>
      <div className="stat-grid">
        <div className="stat-card">
          <span className="stat-icon">💰</span>
          <div><p className="stat-label">Total Revenue</p><h2>₹{stats.totalRevenue.toFixed(2)}</h2></div>
        </div>
        <div className="stat-card">
          <span className="stat-icon">🧾</span>
          <div><p className="stat-label">Total Orders</p><h2>{stats.totalOrders}</h2></div>
        </div>
        <div className="stat-card">
          <span className="stat-icon">📈</span>
          <div><p className="stat-label">Avg. Order Value</p><h2>₹{stats.avgOrder.toFixed(2)}</h2></div>
        </div>
        <div className="stat-card">
          <span className="stat-icon">🍽️</span>
          <div><p className="stat-label">Menu Items</p><h2>{items.length}</h2></div>
        </div>
        <div className="stat-card">
          <span className="stat-icon">☀️</span>
          <div><p className="stat-label">Today's Orders</p><h2>{stats.todayOrders}</h2></div>
        </div>
        <div className="stat-card">
          <span className="stat-icon">🪙</span>
          <div><p className="stat-label">Today's Revenue</p><h2>₹{stats.todayRevenue.toFixed(2)}</h2></div>
        </div>
      </div>

      <div className="dash-panel">
        <h3>🔥 Top Selling Items</h3>
        {stats.topItems.length === 0 ? <p className="empty-state">No orders yet.</p> : (
          <ul className="top-items-list">
            {stats.topItems.map(([name, qty], i) => (
              <li key={name}>
                <span className="rank">#{i + 1}</span>
                <span className="name">{name}</span>
                <span className="qty">{qty} sold</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

import { useState } from 'react'
import { useOrders } from '../../context/OrderContext.jsx'
import { useNavigate } from 'react-router-dom'

export default function DashOrders() {
  const { orders, deleteOrder, updateOrderStatus, clearAllOrders } = useOrders()
  const [filter, setFilter] = useState('All')
  const navigate = useNavigate()

  const filtered = filter === 'All' ? orders : orders.filter(o => o.status === filter)

  const handleDelete = (id) => {
    if (confirm('Delete this order/receipt permanently?')) deleteOrder(id)
  }

  const handleClearAll = () => {
    if (orders.length === 0) return
    if (confirm('This will delete ALL orders. Continue?')) clearAllOrders()
  }

  return (
    <div className="dash-orders">
      <div className="dash-header-row">
        <h1>Orders & Receipts ({orders.length})</h1>
        <button className="btn-danger" onClick={handleClearAll}>🗑️ Clear All</button>
      </div>

      <div className="order-filters">
        {['All', 'Completed', 'Cancelled', 'Refunded'].map(f => (
          <button key={f} className={`pill ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="empty-state">No orders found.</p>
      ) : (
        <div className="dash-table-wrap">
          <table className="dash-table">
            <thead>
              <tr><th>Bill No</th><th>Customer</th><th>Table</th><th>Items</th><th>Total</th><th>Payment</th><th>Date</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.map(o => (
                <tr key={o.id}>
                  <td>{o.id}</td>
                  <td>{o.customerName}</td>
                  <td>{o.tableNo}</td>
                  <td>{o.items.reduce((s, i) => s + i.qty, 0)} items</td>
                  <td>₹{o.grandTotal.toFixed(2)}</td>
                  <td>{o.paymentMode}</td>
                  <td>{new Date(o.date).toLocaleString()}</td>
                  <td>
                    <select value={o.status} onChange={e => updateOrderStatus(o.id, e.target.value)}>
                      <option>Completed</option>
                      <option>Cancelled</option>
                      <option>Refunded</option>
                    </select>
                  </td>
                  <td className="actions-cell">
                    <button onClick={() => navigate(`/receipt/${o.id}`)}>👁️</button>
                    <button onClick={() => handleDelete(o.id)}>🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

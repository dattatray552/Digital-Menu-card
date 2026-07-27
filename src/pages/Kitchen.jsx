import { useOrders } from '../context/OrderContext.jsx'
import { useNavigate } from 'react-router-dom'

export default function Kitchen() {
  const { orders, updateOrderStatus } = useOrders()
  const navigate = useNavigate()
  const activeOrders = orders.filter(o => o.status === 'Pending' || o.status === 'Preparing')

  return (
    <div className="kitchen-page">
      <h1>🍳 Kitchen Orders ({activeOrders.length})</h1>

      {activeOrders.length === 0 ? (
        <p className="empty-state">No active orders right now.</p>
      ) : (
        <div className="kitchen-table-wrap">
          <table className="kitchen-table">
            <thead>
              <tr>
                <th>Table</th>
                <th>Bill No</th>
                <th>Items</th>
                <th>Time</th>
                <th>Status</th>
                <th>Action</th>
                <th>Receipt</th>
              </tr>
            </thead>
            <tbody>
              {activeOrders.map(o => (
                <tr key={o.id}>
                  <td className="table-no-cell">{o.tableNo}</td>
                  <td>{o.id}</td>
                  <td className="items-cell">
                    {o.items.map(i => (
                      <div key={i.id}>{i.qty}x {i.name}</div>
                    ))}
                  </td>
                  <td>{new Date(o.date).toLocaleTimeString()}</td>
                  <td>
                    <span className={`status-pill ${o.status.toLowerCase()}`}>
                      {o.status === 'Pending' ? '⏱️ 10 min left' : '👨‍🍳 Preparing'}
                    </span>
                  </td>
                  <td>
                    {o.status === 'Pending' && (
                      <button className="btn-kitchen" onClick={() => updateOrderStatus(o.id, 'Preparing')}>
                        Start Preparing
                      </button>
                    )}
                    {o.status === 'Preparing' && (
                      <button className="btn-kitchen ready" onClick={() => updateOrderStatus(o.id, 'Ready')}>
                        ✅ Mark Ready
                      </button>
                    )}
                  </td>
                  <td>
                    <button
                    className="btn-receipt"onClick={() => navigate(`/kitchen-receipt/${o.id}`)}>
                   🧾 View Receipt
                      </button>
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
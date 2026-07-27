import { useParams } from 'react-router-dom'
import { useOrders } from '../context/OrderContext.jsx'
import { useMenu } from '../context/MenuContext.jsx'

export default function KitchenReceipt() {
  const { id } = useParams()
  const { orders } = useOrders()
  const { restaurant } = useMenu()

  const order = orders.find(o => o.id === id)

  if (!order) return <h2>Receipt Not Found</h2>

  return (
    <div className="receipt-page">
      <div className="receipt-paper">

        <div className="receipt-head">
          <h2>{restaurant.name}</h2>
        </div>

        <div className="receipt-divider" />

        <div className="receipt-meta">
          <span>Order No</span>
          <span>{order.id}</span>
        </div>

        <div className="receipt-meta">
          <span>Table</span>
          <span>{order.tableNo}</span>
        </div>

        <div className="receipt-meta">
          <span>Time</span>
          <span>{new Date(order.date).toLocaleTimeString()}</span>
        </div>

        <div className="receipt-divider" />

        <table className="receipt-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Qty</th>
            </tr>
          </thead>

          <tbody>
            {order.items.map(item => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.qty}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="receipt-divider" />

      </div>
    </div>
  )
}
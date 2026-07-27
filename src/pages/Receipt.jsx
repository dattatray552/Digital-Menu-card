import { useParams, Link } from 'react-router-dom'
import { useOrders } from '../context/OrderContext.jsx'
import { useMenu } from '../context/MenuContext.jsx'

export default function Receipt() {
  const { id } = useParams()
  const { orders } = useOrders()
  const { restaurant } = useMenu()

  const order = orders.find(o => o.id === id)

  if (!order) {
    return (
      <div className="cart-empty">
        <h2>Receipt not found</h2>
        <Link to="/menu" className="btn-primary">
          Back to Menu
        </Link>
      </div>
    )
  }

  const handlePrint = () => window.print()

  return (
    <div className="receipt-page">
      <div className="receipt-paper" id="receipt-print">

        {/* Restaurant Details */}
        <div className="receipt-head">
          <h2>{restaurant.name}</h2>
          <p>{restaurant.address}</p>
          <p>Ph: {restaurant.phone} | GSTIN: {restaurant.gstNo}</p>
        </div>

        <div className="receipt-divider" />

        {/* Bill Details */}
        <div className="receipt-meta">
          <span>Bill No: {order.id}</span>
          <span>{new Date(order.date).toLocaleString()}</span>
        </div>

        <div className="receipt-meta">
          <span>Customer: {order.customerName}</span>
          <span>Table: {order.tableNo}</span>
        </div>

        <div className="receipt-divider" />

        {/* Items */}
        <table className="receipt-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Qty</th>
              <th>Rate</th>
              <th>Amt</th>
            </tr>
          </thead>

          <tbody>
            {order.items.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.qty}</td>
                <td>₹{item.price}</td>
                <td>₹{item.price * item.qty}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="receipt-divider" />

        {/* Bill Summary */}
        <div className="receipt-row">
          <span>Subtotal</span>
          <span>₹{order.subTotal.toFixed(2)}</span>
        </div>

        <div className="receipt-row">
          <span>CGST (2.5%)</span>
          <span>₹{(order.tax / 2).toFixed(2)}</span>
        </div>

        <div className="receipt-row">
          <span>SGST (2.5%)</span>
          <span>₹{(order.tax / 2).toFixed(2)}</span>
        </div>

        <div className="receipt-row grand">
          <span>Grand Total</span>
          <span>₹{order.grandTotal.toFixed(2)}</span>
        </div>

        <div className="receipt-divider" />

        {/* Payment */}
        <div className="receipt-row">
          <span>Payment Mode</span>
          <span>{order.paymentMode}</span>
        </div>

        <div className="receipt-divider" />

        
        
        <p className="receipt-thanks">
          🙏 Thank You! Visit Again.
        </p>

      </div>

      <div className="receipt-actions">
        <button className="btn-primary" onClick={handlePrint}>
          🖨️ Print Bill
        </button>

        <Link to="/menu" className="btn-secondary">
          Order Again
        </Link>
      </div>
    </div>
  )
}
import { useState } from 'react'
import { useCart } from '../context/CartContext.jsx'
import { useOrders } from '../context/OrderContext.jsx'
import { useNavigate, Link } from 'react-router-dom'
import OrderConfirmedModal from '../components/OrderConfirmedModal.jsx'

export default function Cart() {
  const { cart, updateQty, removeFromCart, clearCart, total } = useCart()
  const { addOrder } = useOrders()
  const navigate = useNavigate()
  const [customerName, setCustomerName] = useState('')
  const [tableNo, setTableNo] = useState('')
  const [paymentMode, setPaymentMode] = useState('Cash')
  const [confirmedOrder, setConfirmedOrder] = useState(null)

  const handlePlaceOrder = () => {
  if (cart.length === 0) return
  if (!customerName.trim()) { alert('Please enter customer name'); return }
  const order = addOrder({
    items: cart,
    customerName,
    tableNo: tableNo || 'Takeaway',
    paymentMode,
  })
  clearCart()
  navigate(`/receipt/${order.id}`)   // ✅ seedha receipt/payment page
}

  const handleProceedToPayment = () => {
    navigate(`/receipt/${confirmedOrder.id}`)
  }

  if (cart.length === 0 && !confirmedOrder) {//
    return (
      <div className="cart-empty">
        <h2>Your cart is empty 🛒</h2>
        <Link to="/menu" className="btn-primary">Browse Menu</Link>
      </div>
    )
  }

  return (
    <div className="cart-page">
      <h1>Your Cart</h1>

      {cart.length > 0 && (
        <>
          <div className="cart-list">
            {cart.map(item => (
              <div className="cart-item" key={item.id}>
                <img src={item.img} alt={item.name} />
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <p>₹{item.price} each</p>
                </div>
                <div className="qty-control">
                  <button onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                  <span>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                </div>
                <div className="cart-item-total">₹{item.price * item.qty}</div>
                <button className="remove-btn" onClick={() => removeFromCart(item.id)}>🗑️</button>
              </div>
            ))}
          </div>

          <div className="checkout-box">
            <h3>Order Details</h3>
            <input
              placeholder="Customer Name *"
              value={customerName}
              onChange={e => setCustomerName(e.target.value)}
            />
            <input
              placeholder="Table No. (leave blank for takeaway)"
              value={tableNo}
              onChange={e => setTableNo(e.target.value)}
            />
            <select value={paymentMode} onChange={e => setPaymentMode(e.target.value)}>
              <option>Cash</option>
              <option>Card</option>
              <option>UPI</option>
            </select>

            <div className="bill-summary">
              <div className="row"><span>Subtotal</span><span>₹{total.toFixed(2)}</span></div>
              <div className="row"><span>Tax (5%)</span><span>₹{(total * 0.05).toFixed(2)}</span></div>
              <div className="row total-row"><span>Total</span><span>₹{(total * 1.05).toFixed(2)}</span></div>
            </div>

            <button className="btn-primary full-width" onClick={handlePlaceOrder}>
              Place Order & Generate Bill
            </button>
            <button className="btn-ghost full-width" onClick={clearCart}>Clear Cart</button>
          </div>
        </>
      )}

      <OrderConfirmedModal order={confirmedOrder} onProceed={handleProceedToPayment} />
    </div>
  )
}
import './OrderConfirmedModal.css'

export default function OrderConfirmedModal({ order, onProceed }) {
  if (!order) return null

  return (
    <div className="ocm-overlay">
      <div className="ocm-box">
        <div className="ocm-icon">✅</div>
        <h2>Order Confirmed!</h2>
        <p className="ocm-msg">
          Your order has been received! 🎉 🎉<br />
            Your food will be served at your table in just<br/>
            <strong>10 minute</strong><br/>
          <strong>thank you</strong>
        </p>

        <div className="ocm-details">
          <div className="row"><span>Bill No</span><span>{order.id}</span></div>
          <div className="row"><span>Table</span><span>{order.tableNo}</span></div>
          <div className="row"><span>Amount to Pay</span><span>₹{order.grandTotal.toFixed(2)}</span></div>
        </div>

        <button className="btn-primary full-width" onClick={onProceed}>
          Proceed to Payment →
        </button>
      </div>
    </div>
  )
}
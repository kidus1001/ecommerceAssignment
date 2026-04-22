import { Link } from 'react-router-dom';
import '../styles/Orders.css';

export default function Orders() {
  // Get orders from localStorage
  let orders = [];
  try {
    const stored = localStorage.getItem('orders');
    if (stored) {
      orders = JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading orders:', error);
    orders = [];
  }

  if (!orders || orders.length === 0) {
    return (
      <main className="orders-page">
        <h1 className="orders-title">Order History</h1>
        <div className="orders-empty">
          <div className="empty-state">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <p>No orders yet</p>
            <Link to="/" className="btn-primary">Start Shopping</Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="orders-page">
      <h1 className="orders-title">Order History</h1>
      <div className="orders-list">
        {orders.map((order, index) => (
          <div key={order.id || index} className="order-card">
            <div className="order-header">
              <div className="order-header-left">
                <span className="order-id">Order #{order.id || index + 1}</span>
                <span className="order-date">{order.date || new Date().toLocaleString()}</span>
              </div>
              <span className="order-total">${(order.total || 0).toFixed(2)}</span>
            </div>
            
            {order.customer && (
              <div className="order-customer">
                <span>👤 {order.customer.name}</span>
                <span>📧 {order.customer.email}</span>
              </div>
            )}
            
            <div className="order-items">
              <div className="order-items-header">
                <span>Items</span>
                <span>Total</span>
              </div>
              {order.items && order.items.map((item, idx) => (
                <div key={idx} className="order-item-row">
                  <span>
                    {item.name} 
                    {item.quantity > 1 && <span className="item-quantity"> ×{item.quantity}</span>}
                  </span>
                  <span>${((item.price || 0) * (item.quantity || 1)).toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
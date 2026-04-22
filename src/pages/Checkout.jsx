import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import '../styles/Checkout.css';

const EMPTY_FORM = { name: '', email: '', address: '' };

export default function Checkout() {
  const { cart, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [confirmed, setConfirmed] = useState(false);
  const [orderId, setOrderId] = useState('');

  function validate() {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Full name is required.';
    if (!form.email.trim()) {
      errs.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = 'Enter a valid email address.';
    }
    if (!form.address.trim()) errs.address = 'Delivery address is required.';
    return errs;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    // Create unique order ID
    const id = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    const order = {
      id,
      date: new Date().toLocaleString(),
      customer: { ...form },
      items: cart.map(({ id, name, price, quantity }) => ({ id, name, price, quantity })),
      total: total,
    };

    // Save to localStorage
    try {
      const existing = JSON.parse(localStorage.getItem('orders') || '[]');
      localStorage.setItem('orders', JSON.stringify([order, ...existing]));
      clearCart();
      setOrderId(id);
      setConfirmed(true);
    } catch (error) {
      console.error('Error saving order:', error);
      alert('There was an error placing your order. Please try again.');
    }
  }

  if (cart.length === 0 && !confirmed) {
    return (
      <main className="checkout-page">
        <h1 className="checkout-title">Checkout</h1>
        <div className="checkout-empty">
          <p>Your cart is empty.</p>
          <Link to="/" className="btn-primary">Continue Shopping</Link>
        </div>
      </main>
    );
  }

  if (confirmed) {
    return (
      <main className="checkout-page">
        <div className="order-confirmed">
          <div className="confirmed-icon">✓</div>
          <h2>Order Confirmed!</h2>
          <p>Thank you, <strong>{form.name}</strong>.</p>
          <p className="order-id-display">Order ID: <strong>{orderId}</strong></p>
          <p>A confirmation email has been sent to <strong>{form.email}</strong></p>
          <div className="confirmed-actions">
            <button className="btn-primary" onClick={() => navigate('/orders')}>View Orders</button>
            <button className="btn-secondary" onClick={() => navigate('/')}>Continue Shopping</button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <h1 className="checkout-title">Checkout</h1>
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit} noValidate>
          <h2 className="form-section-title">Shipping Information</h2>

          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              className={errors.name ? 'input-error' : ''}
              placeholder="John Doe"
            />
            {errors.name && <span className="error-msg">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className={errors.email ? 'input-error' : ''}
              placeholder="john@example.com"
            />
            {errors.email && <span className="error-msg">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="address">Delivery Address *</label>
            <textarea
              id="address"
              name="address"
              value={form.address}
              onChange={handleChange}
              className={errors.address ? 'input-error' : ''}
              placeholder="123 Main Street, Apt 4B, City, ZIP Code"
              rows={3}
            />
            {errors.address && <span className="error-msg">{errors.address}</span>}
          </div>

          <button type="submit" className="btn-place-order">Place Order</button>
        </form>

        <div className="checkout-summary">
          <h2 className="form-section-title">Order Summary</h2>
          <div className="summary-items">
            {cart.map(item => (
              <div key={item.id} className="summary-row">
                <span>{item.name} <span className="qty-label">×{item.quantity}</span></span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="summary-divider" />
          <div className="summary-total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </main>
  );
}
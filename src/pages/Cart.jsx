import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../styles/Cart.css';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, total } = useCart();

  if (cart.length === 0) {
    return (
      <main className="cart-page">
        <div className="cart-empty">
          <div className="cart-empty-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added any items yet</p>
          <Link to="/" className="btn-shop-now">Start Shopping</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <div className="cart-header">
        <h1 className="cart-title">
          Shopping Cart
          <span className="cart-item-count">{cart.length} {cart.length === 1 ? 'item' : 'items'}</span>
        </h1>
        <Link to="/" className="continue-shopping">← Continue Shopping</Link>
      </div>

      <div className="cart-layout">
        <div className="cart-items">
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-item-image" />
              
              <div className="cart-item-info">
                <span className="cart-item-category">{item.category}</span>
                <h3 className="cart-item-name">{item.name}</h3>
                <span className="cart-item-price">${item.price.toFixed(2)} each</span>
              </div>
              
              <div className="cart-item-controls">
                <div className="quantity-control">
                  <button 
                    className="qty-btn"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    −
                  </button>
                  <span className="qty-value">{item.quantity}</span>
                  <button 
                    className="qty-btn"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
                
                <span className="cart-item-subtotal">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
                
                <button 
                  className="btn-remove" 
                  onClick={() => removeFromCart(item.id)}
                  title="Remove item"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2 className="summary-title">Order Summary</h2>
          
          <div className="summary-items-list">
            {cart.map(item => (
              <div key={item.id} className="summary-item">
                <div>
                  <span className="summary-item-name">{item.name}</span>
                  <span className="summary-item-qty"> × {item.quantity}</span>
                </div>
                <span className="summary-item-price">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          
          <div className="summary-divider"></div>
          
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${total.toFixed(2)}</span>
          </div>
          
          <div className="summary-row">
            <span>Shipping</span>
            <span style={{ color: '#2e7d32' }}>Free</span>
          </div>
          
          <div className="summary-total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          
          <Link to="/checkout" className="btn-checkout">
            Proceed to Checkout
          </Link>
          
          <Link to="/" className="btn-continue">
            Continue Shopping
          </Link>
        </div>
      </div>
    </main>
  );
}
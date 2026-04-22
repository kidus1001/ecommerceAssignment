import { useParams, useNavigate, Link } from 'react-router-dom';
import { useState } from 'react';
import productsData from '../data/products';
import { useCart } from '../context/CartContext';
import '../styles/ProductDetail.css';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, cart } = useCart();
  const [added, setAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const product = productsData.find(p => p.id === Number(id));

  if (!product) {
    return (
      <div className="not-found">
        <h2>Product not found</h2>
        <Link to="/" className="back-link">← Back to Shop</Link>
      </div>
    );
  }

  const inCart = cart.find(item => item.id === product.id);
  const inStock = product.stock > 0;

  function handleAddToCart() {
    if (!inStock) return;
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="detail-page">
      <button onClick={() => navigate(-1)} className="back-btn">
        ← Back
      </button>

      <div className="detail-container">
        {/* Left side - Image */}
        <div className="detail-image">
          <img src={product.image} alt={product.name} />
          {!inStock && <div className="out-stock-overlay">Out of Stock</div>}
        </div>

        {/* Right side - Info */}
        <div className="detail-content">
          <span className="detail-category">{product.category}</span>
          <h1 className="detail-name">{product.name}</h1>
          <div className="detail-price">${product.price.toFixed(2)}</div>
          
          <div className="detail-stock">
            {inStock ? (
              <span className="in-stock">✓ In Stock ({product.stock} available)</span>
            ) : (
              <span className="out-stock">✗ Out of Stock</span>
            )}
          </div>

          <p className="detail-description">{product.description}</p>

          {inStock && (
            <div className="detail-quantity">
              <label>Quantity:</label>
              <div className="quantity-selector">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >-</button>
                <span>{quantity}</span>
                <button 
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock}
                >+</button>
              </div>
            </div>
          )}

          <div className="detail-buttons">
            <button 
              className="add-btn"
              onClick={handleAddToCart}
              disabled={!inStock}
            >
              {added ? "Added!" : `Add to Cart - $${(product.price * quantity).toFixed(2)}`}
            </button>
            <Link to="/cart" className="cart-btn">
              View Cart
            </Link>
          </div>

          {inCart && (
            <div className="cart-note">
              {inCart.quantity} item(s) already in cart
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
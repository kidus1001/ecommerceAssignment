import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../styles/ProductCard.css';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const inStock = product.stock > 0;

  function handleAdd(e) {
    e.preventDefault();
    if (inStock) addToCart(product);
  }

  return (
    <Link to={`/product/${product.id}`} className="product-card">
      <div className="product-card-img-wrap">
        <img src={product.image} alt={product.name} className="product-card-img" />
        <span className={`stock-badge ${inStock ? 'in-stock' : 'out-stock'}`}>
          {inStock ? `${product.stock} in stock` : 'Out of stock'}
        </span>
      </div>
      <div className="product-card-body">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        <div className="product-card-footer">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <button
            className={`btn-add ${!inStock ? 'btn-disabled' : ''}`}
            onClick={handleAdd}
            disabled={!inStock}
          >
            {inStock ? 'Add to Cart' : 'Unavailable'}
          </button>
        </div>
      </div>
    </Link>
  );
}

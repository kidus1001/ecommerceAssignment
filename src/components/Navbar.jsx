import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../styles/Navbar.css';

export default function Navbar() {
  const { itemCount } = useCart();

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">Nostalgic Ecommerce</Link>
      <div className="navbar-links">
        <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          Home
        </NavLink>
        <NavLink to="/orders" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          Orders
        </NavLink>
        <NavLink to="/cart" className={({ isActive }) => isActive ? 'nav-link cart-link active' : 'nav-link cart-link'}>
          Cart
          {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
        </NavLink>
      </div>
    </nav>
  );
}
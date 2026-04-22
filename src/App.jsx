import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import './App.css';

function migrateStorage() {
  if (localStorage.getItem('productsCache')) {
    localStorage.removeItem('productsCache');
  }
  
  if (localStorage.getItem('token') && !localStorage.getItem('user')) {
    localStorage.removeItem('token');
  }
  
  const orders = localStorage.getItem('orders');
  if (orders) {
    try {
      const parsedOrders = JSON.parse(orders);
      let needsUpdate = false;
      
      const fixedOrders = parsedOrders.map(order => {
        if (order.customerInfo && !order.customer) {
          needsUpdate = true;
          const { customerInfo, ...rest } = order;
          return { ...rest, customer: customerInfo };
        }
        return order;
      });
      
      if (needsUpdate) {
        localStorage.setItem('orders', JSON.stringify(fixedOrders));
      }
    } catch (e) {
      console.error('Error migrating orders:', e);
    }
  }
}

export default function App() {
  useEffect(() => {
    migrateStorage();
  }, []);

  return (
    <BrowserRouter>
      <CartProvider>
        <Navbar />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/orders" element={<Orders />} />
          </Routes>
        </main>
      </CartProvider>
    </BrowserRouter>
  );
}
import { useState, useEffect, useRef } from 'react';
import ProductCard from '../components/ProductCard';
import productsData from '../data/products';
import {
  getCachedProducts,
  setCachedProducts,
  getRecentSearches,
  addRecentSearch,
  getSessionFilter,
  setSessionFilter,
} from '../utils/cache';
import '../styles/Home.css';

const CATEGORIES = ['All', ...Array.from(new Set(productsData.map(p => p.category)))];

export default function Home() {
  const [products, setProducts] = useState(() => {
    const cached = getCachedProducts();
    if (cached && cached.length > 0) {
      return cached;
    }
    return [];
  });
  
  const [loading, setLoading] = useState(() => {
    const cached = getCachedProducts();
    return !(cached && cached.length > 0);
  });
  
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(getSessionFilter());
  const [recentSearches, setRecentSearches] = useState(getRecentSearches());
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    const cached = getCachedProducts();
    
    if (cached && cached.length > 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLoading(false);
      return;
    }
    
    const timer = setTimeout(() => {
      setCachedProducts(productsData);
      setProducts(productsData);
      setLoading(false);
    }, 500);
    
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    function handleClick(e) {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  function handleSearchChange(e) {
    const value = e.target.value;
    setSearch(value);
    setShowSuggestions(value.length > 0);
  }

  function handleSearchSubmit() {
    if (search.trim()) {
      addRecentSearch(search.trim());
      setRecentSearches(getRecentSearches());
    }
  }

  function handleSuggestionClick(suggestion) {
    setSearch(suggestion);
    setShowSuggestions(false);
    addRecentSearch(suggestion);
    setRecentSearches(getRecentSearches());
  }

  function handleCategoryChange(e) {
    const val = e.target.value;
    setCategory(val);
    setSessionFilter(val);
  }

  const filtered = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'All' || product.category === category;
    return matchesSearch && matchesCategory;
  });

  const suggestionsToShow = recentSearches.filter(
    s => s.toLowerCase().includes(search.toLowerCase()) && s !== search.toLowerCase()
  );

  if (loading) {
    return (
      <main className="home">
        <div className="home-hero">
          <h1 className="home-title">Discover Our Products</h1>
          <p className="home-subtitle">Quality items across Electronics, Clothing, Books, and more.</p>
        </div>
        <div className="loading-wrap">
          <div className="spinner"></div>
          <p className="loading-text">Loading products...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="home">
      <div className="home-hero">
        <h1 className="home-title">Discover Our Products</h1>
        <p className="home-subtitle">Quality items across Electronics, Clothing, Books, and more.</p>
      </div>

      <div className="home-controls">
        <div className="search-wrap" ref={searchRef}>
          <input
            type="text"
            className="search-input"
            placeholder="Search products..."
            value={search}
            onChange={handleSearchChange}
            onFocus={() => setShowSuggestions(true)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearchSubmit()}
            onBlur={handleSearchSubmit}
          />
          {showSuggestions && suggestionsToShow.length > 0 && (
            <ul className="suggestions-list">
              {suggestionsToShow.map(s => (
                <li 
                  key={s} 
                  className="suggestion-item" 
                  onMouseDown={() => handleSuggestionClick(s)}
                >
                  {s}
                </li>
              ))}
            </ul>
          )}
        </div>

        <select className="category-select" value={category} onChange={handleCategoryChange}>
          {CATEGORIES.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="no-results">
          <p>No products match your search.</p>
        </div>
      ) : (
        <div className="product-grid">
          {filtered.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}
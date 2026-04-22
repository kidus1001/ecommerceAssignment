const CACHE_TTL = 5 * 60 * 1000;
const CACHE_KEY = 'products_cache';
const SEARCH_KEY = 'recentSearches';

export function getCachedProducts() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    
    const { data, timestamp } = JSON.parse(raw);
    
    if (Date.now() - timestamp > CACHE_TTL) {
      localStorage.removeItem(CACHE_KEY);
      return null;
    }
    
    return data;
  } catch (error) {
    console.error('Error reading cache:', error);
    return null;
  }
}

export function setCachedProducts(products) {
  try {
    const cacheData = {
      data: products,
      timestamp: Date.now()
    };
    localStorage.setItem(CACHE_KEY, JSON.stringify(cacheData));
  } catch (error) {
    console.error('Error saving to cache:', error);
  }
}

export function getRecentSearches() {
  try {
    const searches = localStorage.getItem(SEARCH_KEY);
    return searches ? JSON.parse(searches) : [];
  } catch (error) {
    return error;
  }
}

export function addRecentSearch(query) {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return;
  
  try {
    let searches = getRecentSearches();
    searches = searches.filter(s => s !== trimmed);
    searches.unshift(trimmed);
    searches = searches.slice(0, 3);
    localStorage.setItem(SEARCH_KEY, JSON.stringify(searches));
  } catch (error) {
    console.error('Error saving search:', error);
  }
}

export function getSessionFilter() {
  try {
    return sessionStorage.getItem('filterCategory') || 'All';
  } catch {
    return 'All';
  }
}

export function setSessionFilter(category) {
  try {
    sessionStorage.setItem('filterCategory', category);
  } catch (error) {
    console.error('Error saving filter:', error);
  }
}
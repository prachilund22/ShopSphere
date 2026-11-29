import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { categories, products } from '../data/products';
import { useShopSphere } from '../context/ShopSphereContext';
import { searchProducts } from '../utils/productSearch';
import { CartIcon, ChevronIcon, CloseIcon, HeartIcon, MenuIcon, MoonIcon, SearchIcon, SunIcon, UserIcon } from './Icons';

export function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { cartCount, wishlistCount, currentUser, theme, toggleTheme, showToast, logout } = useShopSphere();
  const [searchTerm, setSearchTerm] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoryMenuOpen, setCategoryMenuOpen] = useState(false);
  const categoryRef = useRef(null);

  // close category menu when clicking outside
  useEffect(() => {
    const handleDocClick = (e) => {
      if (!categoryRef.current) return;
      if (!categoryRef.current.contains(e.target)) {
        setCategoryMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleDocClick);
    return () => document.removeEventListener('mousedown', handleDocClick);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setCategoryMenuOpen(false);
  }, [location.pathname, location.search]);

  const suggestions = useMemo(() => {
    if (!searchTerm.trim()) return [];
    return searchProducts(searchTerm, products).slice(0, 6);
  }, [searchTerm]);

  const showSuggestions = Boolean(searchTerm.trim());

  const selectSuggestion = (product) => {
    navigate(`/product/${product.id}`);
    setSearchTerm('');
  };

  const renderSuggestions = () => showSuggestions && (
    <div className="search-suggestions" role="listbox">
      {suggestions.length > 0 ? suggestions.map((product) => (
        <button
          key={product.id}
          type="button"
          className="search-suggestion"
          onClick={() => selectSuggestion(product)}
        >
          <img src={product.image} alt="" />
          <span>
            <strong>{product.title}</strong>
            <small>{product.category}</small>
          </span>
        </button>
      )) : <p className="search-suggestion-empty">No matching products found.</p>}
    </div>
  );

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const term = searchTerm.trim();
    if (!term) {
      showToast('Type a product name to search.', 'info');
      return;
    }
    navigate(`/products?q=${encodeURIComponent(term)}`);
    setMobileMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="navbar container">
        <Link to="/" className="brand-mark" aria-label="ShopSphere home">
          <span>ShopSphere</span>
        </Link>

        <form className="search-bar" onSubmit={handleSearchSubmit}>
          <div className="search-input-wrap">
            <SearchIcon />
            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search"
              aria-label="Search products"
            />
            {searchTerm && (
              <button type="button" className="clear-search" onClick={() => setSearchTerm('')} aria-label="Clear search">
                <CloseIcon />
              </button>
            )}
          </div>
          {renderSuggestions()}
        </form>

        <nav className={`navbar-links ${mobileMenuOpen ? 'open' : ''}`}>
          <div className="nav-group" ref={categoryRef}>
            <button type="button" className="nav-link dropdown-trigger" onClick={() => setCategoryMenuOpen((value) => !value)}>
              Categories <ChevronIcon rotated={categoryMenuOpen} />
            </button>
            {categoryMenuOpen && (
              <div className="dropdown-menu categories-menu">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    className="dropdown-item"
                    onClick={() => navigate(`/products?category=${encodeURIComponent(category)}`)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            )}
          </div>

          <NavLink to="/" className="nav-link">
            Home
          </NavLink>
          <NavLink to="/products" className="nav-link">
            Products
          </NavLink>
          {currentUser && (
            <>
              <NavLink to="/wishlist" className="icon-link">
                <HeartIcon filled={wishlistCount > 0} />
                <span>Wishlist</span>
                {wishlistCount > 0 && <strong>{wishlistCount}</strong>}
              </NavLink>
              <NavLink to="/cart" className="icon-link">
                <CartIcon />
                <span>Cart</span>
                {cartCount > 0 && <strong>{cartCount}</strong>}
              </NavLink>
            </>
          )}
          {currentUser ? (
            <div className="profile-chip-wrap">
              <NavLink to="/profile" className="profile-chip">
                <UserIcon />
                <span>{currentUser.name.split(' ')[0]}</span>
              </NavLink>
              <button type="button" className="btn btn-ghost logout-btn" onClick={logout}>
                Logout
              </button>
            </div>
          ) : (
            <div className="auth-links">
              <NavLink to="/login" className="btn btn-ghost">
                Login
              </NavLink>
              <NavLink to="/register" className="btn btn-primary">
                Register
              </NavLink>
            </div>
          )}
          <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label="Toggle dark mode">
            {theme === 'light' ? <MoonIcon /> : <SunIcon />}
          </button>
        </nav>

        <button type="button" className="mobile-toggle" onClick={() => setMobileMenuOpen((value) => !value)} aria-label="Open menu">
          {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-panel container">
          <form className="search-bar mobile-search" onSubmit={handleSearchSubmit}>
            <div className="search-input-wrap">
              <SearchIcon />
              <input
                type="text"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search products..."
                aria-label="Search products"
              />
            </div>
            <button type="submit" className="btn btn-primary search-submit">
              Search
            </button>
            {renderSuggestions()}
          </form>

          <div className="mobile-links">
            <NavLink to="/" className="mobile-link">
              Home
            </NavLink>
            <NavLink to="/products" className="mobile-link">
              Products
            </NavLink>
            {currentUser && (
              <>
                <NavLink to="/wishlist" className="mobile-link">
                  Wishlist ({wishlistCount})
                </NavLink>
                <NavLink to="/cart" className="mobile-link">
                  Cart ({cartCount})
                </NavLink>
              </>
            )}
            <NavLink to="/profile" className="mobile-link">
              Profile
            </NavLink>
            <button type="button" className="mobile-link mobile-link-button" onClick={toggleTheme}>
              {theme === 'light' ? 'Dark mode' : 'Light mode'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

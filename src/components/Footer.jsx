import React from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../data/products';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid container">
        <div>
          <h3>ShopSphere</h3>
          <p>Discover everyday essentials, trending finds, and great deals for a simple, enjoyable shopping experience.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            Home
          </Link>
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/wishlist">Wishlist</Link>
        </div>
        <div>
          <h4>Categories</h4>
          {categories.map((category) => (
            <Link key={category} to={`/products?category=${encodeURIComponent(category)}`}>
              {category}
            </Link>
          ))}
        </div>
        <div>
          <h4>Contact</h4>
          <p>shopphere@gmail.com</p>
          <p>+91 98765 43210</p>
        </div>
      </div>
      <div className="footer-bottom container">© 2026 ShopSphere.in</div>
    </footer>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { useShopSphere } from '../context/ShopSphereContext';

export function UserProfilePage() {
  const { currentUser, cartCount, wishlistCount, lastOrder, theme, toggleTheme, logout } = useShopSphere();

  if (!currentUser) {
    return (
      <section className="container page-section profile-login-required">
        <div className="empty-state">
          <h1>Please login first</h1>
          <p>Your profile and shopping data are stored securely in your ShopSphere account.</p>
          <div className="hero-actions">
            <Link to="/login" className="btn btn-primary">Login</Link>
            <Link to="/register" className="btn btn-ghost">Register</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="container page-section">
      <div className="page-title-row">
        <div>
          <span className="section-kicker">User profile</span>
          <h1>Account dashboard</h1>
        </div>
        <button type="button" className="btn btn-ghost" onClick={logout}>Logout</button>
      </div>

      <div className="profile-grid">
        <article className="profile-card">
          <h3>Profile details</h3>
          <p><strong>Name:</strong> {currentUser.name}</p>
          <p><strong>Email:</strong> {currentUser.email}</p>
          <p><strong>Theme:</strong> {theme}</p>
          <button type="button" className="btn btn-primary" onClick={toggleTheme}>Toggle theme</button>
        </article>

        <article className="profile-card">
          <h3>Shopping activity</h3>
          <p><strong>Cart items:</strong> {cartCount}</p>
          <p><strong>Wishlist items:</strong> {wishlistCount}</p>
          <p><strong>Last order:</strong> {lastOrder?.orderId || 'No order yet'}</p>
          <Link to="/order-history" className="btn btn-primary">View order history</Link>
          <Link to="/order-success" className="btn btn-ghost">View success page</Link>
        </article>
      </div>
    </section>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { useShopSphere } from '../context/ShopSphereContext';
import { ProductCard } from '../components/ProductCard';

export function WishlistPage() {
  const { wishlistItems } = useShopSphere();

  return (
    <section className="container page-section">
      <div className="page-title-row">
        <div>
          <span className="section-kicker">Wishlist</span>
          <h1>Products you saved for later</h1>
        </div>
        <Link to="/products" className="btn btn-ghost">Continue shopping</Link>
      </div>

      {wishlistItems.length === 0 ? (
        <div className="empty-state">
          <h2>Your wishlist is empty</h2>
          <p>Add products from any product card or details page.</p>
        </div>
      ) : (
        <div className="product-grid product-grid-wide">
          {wishlistItems.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      )}
    </section>
  );
}

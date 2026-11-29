import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShopSphere } from '../context/ShopSphereContext';
import { HeartIcon, StarIcon } from './Icons';
import { formatPrice } from '../utils/format';
/* Quick-view modal temporarily disabled for debugging */

const fallbackImage = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="900" height="900" viewBox="0 0 900 900"%3E%3Crect width="900" height="900" fill="%23f5f7fb"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" fill="%23999" font-family="Arial, sans-serif" font-size="32"%3EImage unavailable%3C/text%3E%3C/svg%3E';

function RatingStars({ rating }) {
  return (
    <div className="rating-stars" aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <StarIcon key={index} filled={index < Math.round(rating)} />
      ))}
      <span>{rating.toFixed(1)}</span>
    </div>
  );
}

export function ProductCard({ product }) {
  const navigate = useNavigate();
  const { wishlist, toggleWishlist, addToCart, inventory } = useShopSphere();
  const wishlisted = wishlist.includes(product.id);
  const availableStock = inventory[product.id] ?? product.stock;
  // debug: quick view removed to rule out modal-related lag
  const isPigeon = product.title && /Pigeon Healthifry/i.test(product.title);
  const isKlosia = product.title && product.title.includes('KLOSIA');

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <article className="product-card" onClick={handleCardClick} role="button" tabIndex={0} onKeyDown={(event) => event.key === 'Enter' && handleCardClick()}>
      <button
        type="button"
        className={`wishlist-fab ${wishlisted ? 'active' : ''}`}
        onClick={(event) => {
          event.stopPropagation();
          toggleWishlist(product.id);
        }}
        aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
      >
        <HeartIcon filled={wishlisted} />
      </button>
      <Link to={`/product/${product.id}`} className="product-image-wrap" onClick={(event) => event.stopPropagation()}>
        <img
          src={product.image}
          alt={product.title}
          className="product-image"
          loading="lazy"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = fallbackImage;
          }}
        />
      </Link>
      <div className={`product-body ${isKlosia ? 'lower-meta' : ''} ${isPigeon ? 'lower-meta-pigeon' : ''}`}>
        <p className="product-category">{product.category}</p>
        <h3>{product.title}</h3>
        <p className="product-description">{product.description}</p>
        <RatingStars rating={product.rating} />
        <div className="price-row">
          <strong>{formatPrice(product.price)}</strong>
          <span className="original-price">{formatPrice(product.originalPrice)}</span>
          <span className="discount-pill">{product.discount}% off</span>
        </div>
        <div className="stock-row">
          <span className={availableStock > 10 ? 'in-stock' : 'low-stock'}>{availableStock > 0 ? (availableStock > 10 ? 'In stock' : 'Low stock') : 'Out of stock'}</span>
          <span>{availableStock} left</span>
        </div>
        <div className="card-actions">
          <button
            type="button"
            className="btn btn-primary"
            disabled={availableStock <= 0}
            onClick={(event) => {
              event.stopPropagation();
              addToCart(product.id);
            }}
          >
            Add to Cart
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={(event) => {
              event.stopPropagation();
              navigate(`/product/${product.id}`);
            }}
          >
            View Details
          </button>
        </div>
      </div>
    </article>
  );
}

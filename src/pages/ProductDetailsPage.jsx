import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { products } from '../data/products';
import { useShopSphere } from '../context/ShopSphereContext';
import { HeartIcon, MinusIcon, PlusIcon, StarIcon, TrashIcon } from '../components/Icons';
import { formatPrice } from '../utils/format';
import { SkeletonCardGrid } from '../components/LoadingUI';

const fallbackImage = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="900" height="900" viewBox="0 0 900 900"%3E%3Crect width="900" height="900" fill="%23f5f7fb"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" fill="%23999" font-family="Arial, sans-serif" font-size="32"%3EImage unavailable%3C/text%3E%3C/svg%3E';

function Stars({ rating }) {
  return (
    <div className="rating-stars">
      {Array.from({ length: 5 }).map((_, index) => <StarIcon key={index} filled={index < Math.round(rating)} />)}
      <span>{rating.toFixed(1)}</span>
    </div>
  );
}

function ReviewForm({ onSubmit }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!rating) return;
    setSubmitting(true);
    try {
      const result = await onSubmit({ rating, comment });
      if (result?.ok === false) return;
      setComment('');
      setRating(5);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="review-form" onSubmit={handleSubmit}>
      <label>Rating</label>
      <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
        <option value={5}>5 - Excellent</option>
        <option value={4}>4 - Good</option>
        <option value={3}>3 - Okay</option>
        <option value={2}>2 - Poor</option>
        <option value={1}>1 - Terrible</option>
      </select>
      <label>Comment (optional)</label>
      <textarea value={comment} onChange={(e) => setComment(e.target.value)} rows={2} placeholder="Optional comment" />
      <div>
        <button type="submit" className="btn btn-primary" disabled={submitting}>{submitting ? 'Submitting...' : 'Submit Review'}</button>
      </div>
    </form>
  );
}

export function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { wishlist, toggleWishlist, addToCart, addRecentlyViewed, currentUser, reviews, addReview, deleteReview, showToast, inventory } = useShopSphere();
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  const product = products.find((item) => String(item.id) === id);
  const relatedProducts = products.filter((item) => item.category === product?.category && item.id !== product?.id).slice(0, 4);
  const recentProducts = products.filter((item) => item.id !== product?.id).slice(0, 4);
  const wishlisted = wishlist.includes(product?.id);

  const gallery = React.useMemo(() => {
    if (!product) return [];
    const images = product.gallery ?? [product.image];
    return Array.from(new Set(images));
  }, [product]);

  const [displayImage, setDisplayImage] = useState(gallery[0] || '');
  const [selectedSize, setSelectedSize] = useState('');

  const sizeOptions = React.useMemo(() => {
    return product?.sizes || [];
  }, [product]);

  const selectedSizeOption = React.useMemo(() => {
    if (!product || !selectedSize) return null;
    const sizes = product.sizes;
    if (!sizes || sizes.length === 0) return null;
    if (typeof sizes[0] === 'string') {
      return sizes.includes(selectedSize) ? { label: selectedSize } : null;
    }
    return sizes.find((option) => option.label === selectedSize) || sizes[0];
  }, [product, selectedSize]);

  const sizePriceAdjustments = {
    '256 GB': 0,
    '512 GB': 400,
    '1 TB': 800
  };

  const selectedPrice = selectedSizeOption?.price ?? ((product?.price ?? 0) + (sizePriceAdjustments[selectedSize] ?? 0));
  const selectedOriginalPrice = selectedSizeOption?.originalPrice ?? ((product?.originalPrice ?? 0) + (sizePriceAdjustments[selectedSize] ?? 0));
  const selectedDiscount = selectedSizeOption?.discount ?? product?.discount;
  const availableStock = product ? inventory[product.id] ?? product.stock : 0;
  const maxQuantity = availableStock;

  // Prefer an explicit `gallery` on the product data. Otherwise build a small
  // fallback gallery (primary image + keyword queries).

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 350);
    return () => window.clearTimeout(timer);
  }, [id]);

  useEffect(() => {
    if (product) {
      addRecentlyViewed(product.id);
    }
    // Intentionally depend only on product id to avoid re-running when
    // the context function reference changes (prevents update loop).
  }, [product?.id]);

  // Reset displayed image when product changes.
  useEffect(() => {
    setDisplayImage(product?.image || '');
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    if (product.sizes && product.sizes.length > 0) {
      const firstOrSecondSize = typeof product.sizes[0] === 'object'
        ? product.sizes[1]?.label || product.sizes[0].label
        : product.sizes[1] || product.sizes[0];
      setSelectedSize(firstOrSecondSize || '');
      return;
    }
    setSelectedSize('');
  }, [product?.id]);


  if (!product) {
    return (
      <section className="container page-section">
        <div className="empty-state">
          <h1>Product not found</h1>
          <p>This item no longer exists in the local product catalog.</p>
          <Link to="/products" className="btn btn-primary">Back to Products</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="container details-page">
      <div className="breadcrumb-row">
        <Link to="/products">Products</Link>
        <span>/</span>
        <span>{product.category}</span>
      </div>

      {loading ? (
        <SkeletonCardGrid count={1} />
      ) : (
        <div className="details-grid">
          <div className="image-panel">
            <div className="thumbnail-list" role="list" aria-label="Product thumbnails">
              {gallery.map((src, i) => (
                <button
                  key={i}
                  type="button"
                  className={`thumbnail-item ${displayImage === src ? 'active' : ''}`}
                  onClick={() => setDisplayImage(src)}
                  aria-label={`Show image ${i + 1}`}
                >
                  <img
                    src={src}
                    alt={`${product.title} thumbnail ${i + 1}`}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = fallbackImage;
                    }}
                  />
                </button>
              ))}
            </div>

            <div className="main-image-card main-image-wrap" aria-label={`${product.title} main image`}>
              <img
                src={displayImage}
                alt={product.title}
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src = fallbackImage;
                }}
              />
            </div>
          </div>

          <div className="details-panel">
            <span className="section-kicker">{product.category}</span>
            <h1>{product.title}</h1>
            <Stars rating={product.rating} />
            <div className="price-details">
              <strong>{formatPrice(selectedPrice)}</strong>
              <span className="original-price">{formatPrice(selectedOriginalPrice)}</span>
              <span className="discount-pill">{selectedDiscount}% off</span>
            </div>

            {sizeOptions.length > 0 && (
              <div className="option-group">
                <div className="option-label">Size:</div>
                <div className="segmented-list">
                  {sizeOptions.map((sizeOption) => {
                    const sizeLabel = typeof sizeOption === 'string' ? sizeOption : sizeOption.label;
                    return (
                      <button key={sizeLabel} type="button" className={`segmented-item ${sizeLabel === selectedSize ? 'active' : ''}`} onClick={() => setSelectedSize(sizeLabel)} aria-pressed={sizeLabel === selectedSize}>{sizeLabel}</button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="about-section">
              <h3>About this item</h3>
              {Array.isArray(product.details) ? (
                <ul className="details-description">
                  {product.details.map((detail, index) => (
                    <li key={index}>{detail}</li>
                  ))}
                </ul>
              ) : (
                <p className="details-description">{product.details || product.description || 'No additional details available for this item.'}</p>
              )}
            </div>

            <div className="stock-row">
              <span className={availableStock > 10 ? 'in-stock' : 'low-stock'}>{availableStock > 0 ? (availableStock > 10 ? 'In stock' : 'Low stock') : 'Out of stock'}</span>
              <span>{availableStock} units available</span>
            </div>

            <div className="quantity-row">
              <span>Quantity</span>
              <div className="quantity-picker">
                <button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))}><MinusIcon /></button>
                <strong>{quantity}</strong>
                <button
                  type="button"
                  onClick={() => {
                    if (quantity >= maxQuantity) {
                      showToast('No more units available.', 'info');
                      return;
                    }
                    setQuantity((value) => Math.min(maxQuantity, value + 1));
                  }}
                >
                  <PlusIcon />
                </button>
              </div>
            </div>

            <div className="details-actions">
              <button type="button" className="btn btn-primary" disabled={availableStock <= 0} onClick={() => addToCart(product.id, quantity, { selectedSize })}>{availableStock > 0 ? 'Add to Cart' : 'Out of Stock'}</button>
              <button type="button" className={`btn btn-ghost ${wishlisted ? 'active' : ''}`} onClick={() => toggleWishlist(product.id)}>
                <HeartIcon filled={wishlisted} /> {wishlisted ? 'Wishlisted' : 'Wishlist'}
              </button>
            </div>

            <div className="info-card">
              <h3>Ratings and reviews</h3>
              {(() => {
                const stored = reviews?.[product.id] ?? [];
                const baseTotal = product.rating * (product.reviews || 0);
                const storedTotal = stored.reduce((s, r) => s + Number(r.rating || 0), 0);
                const totalCount = (product.reviews || 0) + stored.length;
                const avg = totalCount > 0 ? (baseTotal + storedTotal) / totalCount : 0;
                return (
                  <>
                    <p>{avg.toFixed(1)} average rating from {totalCount} verified buyers.</p>
                    <div className="reviews-list">
                      {stored.length === 0 ? <small>No customer reviews yet.</small> : (
                        stored.slice().reverse().map((r, i) => (
                          <div key={r.reviewId || i} className="review-item">
                            <div className="review-item-header">
                              <strong>{r.name}</strong>
                              {currentUser && r.isMine && (
                                <button
                                  type="button"
                                  className="review-delete-button"
                                  aria-label={`Delete your review for ${product.title}`}
                                  onClick={async () => {
                                    if (!window.confirm('Delete your review? This cannot be undone.')) return;
                                    await deleteReview(product.id, r.reviewId);
                                  }}
                                >
                                  <TrashIcon />
                                </button>
                              )}
                            </div>
                            <div className="rating-stars"><span>{r.rating} / 5</span></div>
                            {r.comment && <p>{r.comment}</p>}
                            <small className="muted">{new Date(r.date).toLocaleString()}</small>
                          </div>
                        ))
                      )}
                    </div>
                  </>
                );
              })()}

              <div className="leave-review">
                {currentUser ? (
                  <ReviewForm onSubmit={async (data) => {
                    const res = await addReview(product.id, data);
                    if (res.ok) {
                      setDisplayImage(product.image);
                    }
                    return res;
                  }} />
                ) : (
                  <p>Please <a href="/login">login</a> to leave a review.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <section className="section-block">
        <div className="section-header">
          <div>
            <span className="section-kicker">Related products</span>
            <h2>More items in this category</h2>
          </div>
        </div>
        <div className="product-grid product-grid-wide">
          {relatedProducts.map((item) => (
            <article key={item.id} className="related-card" onClick={() => navigate(`/product/${item.id}`)} role="button" tabIndex={0}>
              <img src={item.image} alt={item.title} />
              <div>
                <h3>{item.title}</h3>
                <p>{formatPrice(item.price)}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-header">
          <div>
            <span className="section-kicker">Recently viewed</span>
            <h2>Keep exploring more products</h2>
          </div>
        </div>
        <div className="product-grid product-grid-wide">
          {recentProducts.map((item) => (
            <article key={item.id} className="related-card" onClick={() => navigate(`/product/${item.id}`)} role="button" tabIndex={0}>
              <img src={item.image} alt={item.title} />
              <div>
                <h3>{item.title}</h3>
                <p>{formatPrice(item.price)}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
}

import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { categories, products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { SkeletonCardGrid } from '../components/LoadingUI';
import { getProductSearchScore } from '../utils/productSearch';

export function ProductListingPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 350);
    return () => window.clearTimeout(timer);
  }, [searchParams]);

  const query = searchParams.get('q') || '';
  const category = searchParams.get('category') || 'All';
  const sort = searchParams.get('sort') || 'best';
  const minPrice = Number(searchParams.get('minPrice') || 0);
  const maxPrice = Number(searchParams.get('maxPrice') || 1000000);
  const minRating = Number(searchParams.get('rating') || 0);

  const filteredProducts = products
    .filter((product) => (query ? getProductSearchScore(product, query) > 0 : true))
    .filter((product) => (category === 'All' ? true : product.category === category))
    .filter((product) => product.price >= minPrice && product.price <= maxPrice)
    .filter((product) => product.rating >= minRating)
    .sort((a, b) => {
      if (query && sort === 'best') {
        return getProductSearchScore(b, query) - getProductSearchScore(a, query) || b.rating - a.rating;
      }
      if (sort === 'priceLow') return a.price - b.price;
      if (sort === 'priceHigh') return b.price - a.price;
      if (sort === 'rating') return b.rating - a.rating;
      if (sort === 'newest') return b.id - a.id;
      return b.rating - a.rating;
    });

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'All') {
      next.delete(key);
    } else {
      next.set(key, String(value));
    }
    setSearchParams(next);
  };

  return (
    <section className="container listing-page">
      <div className="page-title-row">
        <div>
          <span className="section-kicker">Product listing</span>
          <h1>Browse ShopSphere collections</h1>
          <p>{filteredProducts.length} products match your filters.</p>
        </div>
        <Link to="/cart" className="btn btn-ghost">Go to Cart</Link>
      </div>

      <div className="listing-layout">
        <aside className="filters-panel">
          <h3>Filters</h3>
          <label>
            Search by name
            <input type="search" value={query} onChange={(event) => updateParam('q', event.target.value)} placeholder="Search products" />
          </label>
          <label>
            Category
            <select value={category} onChange={(event) => updateParam('category', event.target.value)}>
              <option>All</option>
              {categories.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label>
            Price min
            <input type="number" min="0" value={minPrice || ''} onChange={(event) => updateParam('minPrice', event.target.value)} placeholder="0" />
          </label>
          <label>
            Price max
            <input type="number" min="0" value={maxPrice === 1000000 ? '' : maxPrice} onChange={(event) => updateParam('maxPrice', event.target.value)} placeholder="Any" />
          </label>
          <label>
            Minimum rating
            <select value={minRating} onChange={(event) => updateParam('rating', event.target.value)}>
              <option value="0">Any</option>
              <option value="4">4+ stars</option>
              <option value="4.5">4.5+ stars</option>
              <option value="4.8">4.8+ stars</option>
            </select>
          </label>
          <button type="button" className="btn btn-ghost full-width" onClick={() => setSearchParams({})}>Clear filters</button>
        </aside>

        <div className="listing-main">
          <div className="sort-bar">
            <span>Sort by</span>
            <select value={sort} onChange={(event) => updateParam('sort', event.target.value)}>
              <option value="best">Best Rating</option>
              <option value="priceLow">Price Low to High</option>
              <option value="priceHigh">Price High to Low</option>
              <option value="rating">Best Rating</option>
              <option value="newest">Newest Products</option>
            </select>
          </div>
          {loading ? <SkeletonCardGrid count={6} /> : <div className="product-grid product-grid-wide">{filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div>}
          {!loading && filteredProducts.length === 0 && <div className="empty-state"><h3>No products found</h3><p>Adjust your filters or search another keyword.</p></div>}
        </div>
      </div>
    </section>
  );
}

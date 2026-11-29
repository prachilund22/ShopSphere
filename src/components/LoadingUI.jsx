import React from 'react';

export function Spinner() {
  return <span className="spinner" aria-label="Loading" />;
}

export function SkeletonCardGrid({ count = 4 }) {
  return (
    <div className="product-grid skeleton-grid" aria-hidden="true">
      {Array.from({ length: count }).map((_, index) => (
        <article className="product-card skeleton-card" key={index}>
          <div className="skeleton skeleton-image" />
          <div className="skeleton skeleton-line" />
          <div className="skeleton skeleton-line short" />
          <div className="skeleton skeleton-line" />
          <div className="skeleton skeleton-line tiny" />
        </article>
      ))}
    </div>
  );
}
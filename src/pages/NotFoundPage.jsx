import React from 'react';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="container page-section">
      <div className="empty-state">
        <h1>404</h1>
        <p>The page you are looking for does not exist.</p>
        <Link to="/" className="btn btn-primary">Back to Home</Link>
      </div>
    </section>
  );
}

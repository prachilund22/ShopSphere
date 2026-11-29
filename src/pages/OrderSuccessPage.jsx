import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useShopSphere } from '../context/ShopSphereContext';
import { formatPrice } from '../utils/format';

export function OrderSuccessPage() {
  const location = useLocation();
  const { lastOrder } = useShopSphere();
  const orderId = location.state?.orderId || lastOrder?.orderId;

  if (!lastOrder) {
    return (
      <section className="container page-section">
        <div className="empty-state">
          <h1>No order found</h1>
          <p>Your order success page will appear after placing an order.</p>
          <Link to="/products" className="btn btn-primary">Continue shopping</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="container page-section">
      <div className="success-card">
        <span className="success-badge">Order placed successfully</span>
        <h1>Thank you for shopping with ShopSphere</h1>
        <p>Your order ID is <strong>{orderId}</strong>.</p>
        <p>Delivery status: {lastOrder.status}</p>
        <div className="success-summary">
          <div><span>Payment</span><strong>{lastOrder.paymentMethod}</strong></div>
          <div><span>Total</span><strong>{formatPrice(lastOrder.total)}</strong></div>
          <div><span>Items</span><strong>{lastOrder.items.length}</strong></div>
        </div>
        <div className="hero-actions">
          <Link to={`/track-order/${orderId}`} className="btn btn-primary">Track order</Link>
          <Link to="/products" className="btn btn-ghost">Continue shopping</Link>
        </div>
      </div>
    </section>
  );
}

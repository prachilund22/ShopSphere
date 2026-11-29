import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useShopSphere } from '../context/ShopSphereContext';
import { formatPrice } from '../utils/format';

export function OrderTrackingPage() {
  const { orderId: orderIdParam } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { lastOrder, orderHistory } = useShopSphere();

  const orderId = orderIdParam || location.state?.orderId || lastOrder?.orderId;
  // Prefer an explicit order from history (when navigating from OrderHistory),
  // otherwise fallback to lastOrder when appropriate.
  const orderFromHistory = orderHistory.find((o) => o.orderId === orderId) || null;
  const order = orderFromHistory || (lastOrder && lastOrder.orderId === orderId ? lastOrder : null);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 5000);
    return () => window.clearInterval(timer);
  }, []);

  if (!order) {
    return (
      <section className="container page-section">
        <div className="empty-state">
          <h1>No tracking data found</h1>
          <p>Place an order first to see the tracking timeline.</p>
          <div className="hero-actions">
            <Link to="/products" className="btn btn-primary">Continue shopping</Link>
            <button type="button" className="btn btn-ghost" onClick={() => navigate('/order-success')}>
              View last order
            </button>
          </div>
        </div>
      </section>
    );
  }

  const trackingSteps = order.trackingSteps || ['Order placed', 'Packed', 'Shipped', 'Out for delivery', 'Delivered'];
  const placedAt = order.placedAt ? new Date(order.placedAt).getTime() : now;
  const elapsedSeconds = Math.max(0, Math.floor((now - placedAt) / 1000));
  const autoStepIndex = Math.min(trackingSteps.length - 1, Math.floor(elapsedSeconds / 5));
  const activeStepIndex = Math.max(order.trackingIndex ?? 0, autoStepIndex);

  return (
    <section className="container page-section">
      <div className="page-title-row">
        <div>
          <span className="section-kicker">Order tracking</span>
          <h1>Track your order</h1>
          <p>Order ID: <strong>{orderId}</strong></p>
        </div>
        <Link to="/order-success" className="btn btn-ghost">Back to order summary</Link>
      </div>

      <div className="form-card">
        <div className="summary-row">
          <span>Status</span>
          <strong>{trackingSteps[activeStepIndex]}</strong>
        </div>
        <div className="summary-row">
          <span>Estimated delivery</span>
          <strong>{order.estimatedDelivery || '2-4 days'}</strong>
        </div>
        <div className="summary-row">
          <span>Total</span>
          <strong>{formatPrice(order.total)}</strong>
        </div>

        <div className="tracking-timeline" role="list" aria-label="Order tracking timeline">
          {trackingSteps.map((step, index) => (
            <div key={step} className={`tracking-step ${index <= activeStepIndex ? 'active' : ''}`} role="listitem">
              <div className="tracking-dot" />
              <div>
                <strong>{step}</strong>
                <p className="muted">{index === activeStepIndex ? 'Current status' : index < activeStepIndex ? 'Completed' : 'Upcoming'}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="tracking-items">
          <h3>Items in this order</h3>
          {order.items.map((item) => (
            <div key={`${item.productId}-${item.selectedSize}`} className="summary-row compact">
              <span>
                {item.product.title}
                {item.selectedSize ? ` (${item.selectedSize})` : ''} × {item.quantity}
              </span>
              <strong>{formatPrice(item.price * item.quantity)}</strong>
            </div>
          ))}
        </div>
        {order.returns && order.returns.length > 0 && (
          <div className="tracking-items">
            <h3>Return requests</h3>
            {order.returns.map((ret) => (
              <div key={ret.returnId} style={{ marginBottom: '1rem' }}>
                <div className="summary-row"><span>Return ID</span><strong>{ret.returnId}</strong></div>
                <div className="summary-row"><span>Requested</span><strong>{new Date(ret.requestedAt).toLocaleString()}</strong></div>
                <div className="summary-row"><span>Reason</span><strong>{ret.reason}</strong></div>
                <div className="tracking-timeline" role="list" aria-label={`Return ${ret.returnId} timeline`}>
                  {(() => {
                    const currentIndex = ret.returnIndex ?? 0;
                    const isFinal = currentIndex >= (ret.returnSteps.length - 1);
                    return ret.returnSteps.map((step, idx) => (
                      <div key={step} className={`tracking-step ${idx <= currentIndex ? 'active' : ''}`} role="listitem">
                        <div className="tracking-dot" />
                        <div>
                          <strong>{step}</strong>
                          <p className="muted">{idx < currentIndex ? 'Completed' : idx === currentIndex ? (isFinal ? 'Completed' : 'Current') : 'Upcoming'}</p>
                        </div>
                      </div>
                    ));
                  })()}
                </div>
                <div className="summary-row"><span>Refund</span><strong>{formatPrice(
                  (typeof ret.refundAmount === 'number' && ret.refundAmount > 0)
                    ? ret.refundAmount
                    : (ret.items || []).reduce((sum, it) => {
                        const orderItem = order.items.find((oi) => oi.productId === it.productId);
                        const unit = (orderItem && orderItem.price) || it.price || 0;
                        return sum + unit * (it.quantity || 1);
                      }, 0)
                )}</strong></div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
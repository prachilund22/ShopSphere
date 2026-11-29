import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useShopSphere } from '../context/ShopSphereContext';
import ReturnModal from '../components/ReturnModal';
import { formatPrice } from '../utils/format';

export function OrderHistoryPage() {
  const { currentUser, orderHistory } = useShopSphere();

  if (!currentUser) {
    return (
      <section className="container page-section">
        <div className="empty-state">
          <h1>Please login first</h1>
          <p>Login to view the orders you placed earlier.</p>
          <Link to="/login" className="btn btn-primary">Login</Link>
        </div>
      </section>
    );
  }

  const { requestReturn } = useShopSphere();
  const userOrders = orderHistory.filter((order) => order.userEmail === currentUser.email);
  const [activeOrder, setActiveOrder] = useState(null);

  const submitReturn = ({ items, reason, note }) => {
    if (!activeOrder) return;
    requestReturn(activeOrder.orderId, { items, reason, note });
    setActiveOrder(null);
  };

  return (
    <section className="container page-section">
      <div className="page-title-row">
        <div>
          <span className="section-kicker">Order history</span>
          <h1>Your previous orders</h1>
          <p>All orders placed by {currentUser.name} are shown here with date and time.</p>
        </div>
        <Link to="/profile" className="btn btn-ghost">Back to profile</Link>
      </div>

      {userOrders.length === 0 ? (
        <div className="empty-state">
          <h1>No orders yet</h1>
          <p>You have not placed any orders so far.</p>
          <Link to="/products" className="btn btn-primary">Start shopping</Link>
        </div>
      ) : (
        <div className="profile-grid">
          {userOrders.map((order) => (
            <article key={order.orderId} className="profile-card">
              <h3>{order.orderId}</h3>
              <p><strong>Date & time:</strong> {new Date(order.placedAt).toLocaleString()}</p>
              <p><strong>Status:</strong> {order.status}</p>
              <p><strong>Items:</strong> {order.items.length}</p>
              <p><strong>Total:</strong> {formatPrice(order.total)}</p>
              <div className="hero-actions">
                <Link to={`/track-order/${order.orderId}`} className="btn btn-primary">Track order</Link>
                {(() => {
                  const hasReturns = order.returns && order.returns.length > 0;
                  const placedAt = order.placedAt ? new Date(order.placedAt).getTime() : 0;
                  const withinWindow = Date.now() - placedAt <= 3 * 24 * 60 * 60 * 1000; // 3 days

                  if (hasReturns) {
                    return <Link to={`/track-order/${order.orderId}`} className="btn btn-ghost">View Returns ({order.returns.length})</Link>;
                  }

                  if (withinWindow) {
                    return <button className="btn btn-ghost" onClick={() => setActiveOrder(order)}>Request Return</button>;
                  }

                  return <button className="btn btn-ghost" disabled>Return window expired</button>;
                })()}
              </div>
            </article>
          ))}
        </div>
      )}
      {activeOrder && (
        <ReturnModal order={activeOrder} onClose={() => setActiveOrder(null)} onSubmit={submitReturn} />
      )}
    </section>
  );
}
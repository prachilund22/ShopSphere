import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShopSphere } from '../context/ShopSphereContext';
import { formatPrice } from '../utils/format';
import { MinusIcon, PlusIcon } from '../components/Icons';

export function CartPage() {
  const navigate = useNavigate();
  const { cartItems, updateCartQuantity, removeFromCart, clearCart, cartSubtotal } = useShopSphere();
  const [coupon, setCoupon] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState('');

  const discountRate = useMemo(() => {
    if (appliedCoupon === 'SAVE10') return 0.1;
    if (appliedCoupon === 'WELCOME5') return 0.05;
    return 0;
  }, [appliedCoupon]);

  const couponDiscount = Math.round(cartSubtotal * discountRate);
  const shipping = cartSubtotal > 500 ? 0 : cartSubtotal > 0 ? 99 : 0;
  const total = Math.max(0, cartSubtotal - couponDiscount + shipping);

  const applyCoupon = () => {
    const code = coupon.trim().toUpperCase();
    if (['SAVE10', 'WELCOME5'].includes(code)) {
      setAppliedCoupon(code);
    } else {
      setAppliedCoupon('');
    }
  };

  if (cartItems.length === 0) {
    return (
      <section className="container page-section">
        <div className="empty-state">
          <h1>Your cart is empty</h1>
          <p>Add items from the product listing or product details page.</p>
          <Link to="/products" className="btn btn-primary">Start Shopping</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="container page-section cart-page">
      <div className="page-title-row">
        <div>
          <span className="section-kicker">Shopping cart</span>
          <h1>Review your selected items</h1>
        </div>
        <button type="button" className="btn btn-ghost" onClick={clearCart}>Empty cart</button>
      </div>

      <div className="checkout-layout">
        <div className="cart-items">
          {cartItems.map((item) => (
            <article key={item.productId} className="cart-item">
              <img src={item.product.image} alt={item.product.title} />
              <div className="cart-info">
                <Link to={`/product/${item.product.id}`}><h3>{item.product.title}</h3></Link>
                <p>{item.product.description}</p>
                {item.selectedSize && <p className="muted">Size: {item.selectedSize}</p>}
                <strong>{formatPrice(item.price)}</strong>
              </div>
              <div className="quantity-picker compact">
                <button type="button" onClick={() => updateCartQuantity(item.productId, -1, item.selectedSize)}><MinusIcon /></button>
                <strong>{item.quantity}</strong>
                <button type="button" onClick={() => updateCartQuantity(item.productId, 1, item.selectedSize)}><PlusIcon /></button>
              </div>
              <div className="cart-actions">
                <button type="button" className="btn btn-ghost" onClick={() => removeFromCart(item.productId, item.selectedSize)}>Remove</button>
              </div>
            </article>
          ))}
        </div>

        <aside className="summary-card">
          <h3>Order summary</h3>
          <div className="summary-row"><span>Subtotal</span><strong>{formatPrice(cartSubtotal)}</strong></div>
          <div className="summary-row"><span>Coupon discount</span><strong>- {formatPrice(couponDiscount)}</strong></div>
          <div className="summary-row"><span>Shipping</span><strong>{shipping === 0 ? 'Free' : formatPrice(shipping)}</strong></div>
          <div className="summary-total"><span>Total</span><strong>{formatPrice(total)}</strong></div>

          <div className="coupon-box">
            <label>
              Coupon code
              <input type="text" value={coupon} onChange={(event) => setCoupon(event.target.value)} placeholder="SAVE10" />
            </label>
            <button type="button" className="btn btn-ghost full-width" onClick={applyCoupon}>Apply Coupon</button>
            {appliedCoupon && <p className="coupon-applied">Coupon {appliedCoupon} applied.</p>}
          </div>

          <button
            type="button"
            className="btn btn-primary full-width"
            onClick={() => navigate('/checkout', { state: { total, cartSubtotal, couponDiscount, shipping, appliedCoupon } })}
          >
            Proceed to Checkout
          </button>
        </aside>
      </div>
    </section>
  );
}

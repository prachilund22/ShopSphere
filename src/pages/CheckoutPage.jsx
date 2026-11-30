import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import paymentIcons from 'payments-icons-library';
import { useShopSphere } from '../context/ShopSphereContext';
import { formatPrice } from '../utils/format';

const paymentMethodIcons = {
  UPI: paymentIcons.getIcons(['gpay', 'phonepe', 'paytm'], 'svg'),
  Card: paymentIcons.getIcons(['visa', 'mastercard', 'rupay'], 'svg')
};

export function CheckoutPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser, cartItems, cartSubtotal, placeOrder } = useShopSphere();
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [checkoutStep, setCheckoutStep] = useState(1);
  const [form, setForm] = useState({ name: currentUser?.name || '', phone: '', address: '', city: '', state: '', pincode: '' });
  const paymentOptions = [
    { value: 'UPI', title: 'UPI', subtitle: 'Google Pay, PhonePe, Paytm', tag: 'Fastest', icons: paymentMethodIcons.UPI },
    { value: 'Card', title: 'Credit / Debit Card', subtitle: 'Visa, Mastercard, RuPay', tag: 'Secure', icons: paymentMethodIcons.Card },
    { value: 'COD', title: 'Cash on Delivery', subtitle: 'Pay after your order arrives', tag: 'Pay later' }
  ];

  const cartState = location.state || {};
  const summarySubtotal = typeof cartState.cartSubtotal === 'number' ? cartState.cartSubtotal : cartSubtotal;
  const summaryCouponDiscount = typeof cartState.couponDiscount === 'number' ? cartState.couponDiscount : 0;
  const summaryShipping = typeof cartState.shipping === 'number' ? cartState.shipping : summarySubtotal > 500 ? 0 : summarySubtotal > 0 ? 99 : 0;
  const total = typeof cartState.total === 'number' ? cartState.total : Math.max(0, summarySubtotal - summaryCouponDiscount + summaryShipping);

  if (!currentUser) {
    return (
      <section className="container page-section">
        <div className="empty-state">
          <h1>Login required</h1>
          <p>Please login or register before placing an order.</p>
          <Link to="/login" state={{ from: '/checkout' }} className="btn btn-primary">Login</Link>
        </div>
      </section>
    );
  }

  if (cartItems.length === 0) {
    return (
      <section className="container page-section">
        <div className="empty-state">
          <h1>Nothing to checkout</h1>
          <p>Your cart is empty right now.</p>
          <Link to="/products" className="btn btn-primary">Browse Products</Link>
        </div>
      </section>
    );
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.name || !form.phone || !form.address || !form.city || !form.state || !form.pincode) {
      return;
    }
    const savedOrder = await placeOrder({
      shippingAddress: form,
      paymentMethod,
      total
    });
    if (!savedOrder) return;
    navigate('/order-success', { state: { orderId: savedOrder.orderId } });
  };

  const goNext = () => {
    if (checkoutStep === 1) {
      if (!form.name || !form.phone || !form.address || !form.city || !form.state || !form.pincode) return;
      setCheckoutStep(2);
    } else if (checkoutStep === 2) {
      if (!paymentMethod) return;
      setCheckoutStep(3);
    }
  };

  const goBack = () => {
    setCheckoutStep((s) => Math.max(1, s - 1));
  };

  return (
    <section className="container page-section">
      <div className="page-title-row">
        <div>
          <span className="section-kicker">Checkout</span>
          <h1>Complete your order</h1>
          <p>{cartState.total ? 'Proceeding from cart summary.' : 'Secure checkout with fake payment UI.'}</p>
        </div>
      </div>

      <form className={`checkout-layout checkout-form checkout-step-${checkoutStep}`} onSubmit={handleSubmit}>
        {checkoutStep === 1 && (
          <div className="form-card">
            <h3>1. Shipping address</h3>
            <div className="form-grid">
              <label>Full name<input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label>
              <label>Phone number<input value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} /></label>
              <label className="span-2">Address<input value={form.address} onChange={(event) => setForm({ ...form, address: event.target.value })} /></label>
              <label>City<input value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })} /></label>
              <label>State<input value={form.state} onChange={(event) => setForm({ ...form, state: event.target.value })} /></label>
              <label>PIN Code<input value={form.pincode} onChange={(event) => setForm({ ...form, pincode: event.target.value })} /></label>
            </div>
            <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
              <button type="button" className="btn btn-primary" onClick={goNext}>Next</button>
            </div>
          </div>
        )}

        {checkoutStep === 2 && (
          <div className="form-card">
            <h3>2. Payment method</h3>
            <div className="payment-options">
              {paymentOptions.map((option) => (
                <label key={option.value} data-method={option.value} className={paymentMethod === option.value ? 'active' : ''}>
                  <input type="radio" checked={paymentMethod === option.value} onChange={() => setPaymentMethod(option.value)} />
                  {option.icons ? (
                    <span className="payment-option-icons" aria-hidden="true">
                      {option.icons.map((icon) => (
                        <img key={icon.icon_name} src={icon.icon_url} alt="" loading="lazy" />
                      ))}
                    </span>
                  ) : (
                    <span className="payment-option-icon" aria-hidden="true">₹</span>
                  )}
                  <span className="payment-option-copy">
                    <strong>{option.title}</strong>
                    <small>{option.subtitle}</small>
                  </span>
                  <span className="payment-option-tag">{option.tag}</span>
                </label>
              ))}
            </div>

            {paymentMethod === 'UPI' && <div className="payment-extra"><label>UPI ID<input placeholder="name@upi" /></label></div>}
            {paymentMethod === 'Card' && (
              <div className="payment-extra form-grid">
                <label className="span-2">Card number<input placeholder="1234 5678 9012 3456" /></label>
                <label>Expiry<input placeholder="MM/YY" /></label>
                <label>CVV<input placeholder="123" /></label>
              </div>
            )}
            {paymentMethod === 'COD' && <p className="muted">Pay in cash when your order is delivered.</p>}

            <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'space-between', gap: '0.75rem' }}>
              <button type="button" className="btn btn-ghost" onClick={goBack}>Back</button>
              <button type="button" className="btn btn-primary" onClick={goNext}>Next</button>
            </div>
          </div>
        )}

        {checkoutStep === 3 && (
          <>
            <div className="form-card">
              <h3>3. Review &amp; place order</h3>
              <p className="muted">Please review your shipping details and selected payment method, then place the order.</p>
              <div style={{ marginTop: '1rem' }}>
                <h4>Shipping</h4>
                <div>{form.name} — {form.phone}</div>
                <div>{form.address}, {form.city}, {form.state} - {form.pincode}</div>
                <h4 style={{ marginTop: '0.8rem' }}>Payment</h4>
                <div>{paymentMethod}</div>
              </div>
            </div>

            <aside className="summary-card">
              <h3>Order summary</h3>
              {cartItems.map((item) => (
                <div className="summary-row compact" key={`${item.productId}-${item.selectedSize}`}>
                  <span>
                    {item.product.title}
                    {item.selectedSize ? ` (${item.selectedSize})` : ''} × {item.quantity}
                  </span>
                  <strong>{formatPrice(item.price * item.quantity)}</strong>
                </div>
              ))}
              <div className="summary-row"><span>Subtotal</span><strong>{formatPrice(summarySubtotal)}</strong></div>
              <div className="summary-row"><span>Coupon discount</span><strong>- {formatPrice(summaryCouponDiscount)}</strong></div>
              <div className="summary-row"><span>Shipping</span><strong>{summaryShipping === 0 ? 'Free' : formatPrice(summaryShipping)}</strong></div>
              <div className="summary-total"><span>Total</span><strong>{formatPrice(total)}</strong></div>
              <div style={{ marginTop: '1rem' }}>
                <button type="button" className="btn btn-ghost" onClick={goBack} style={{ marginRight: '0.6rem' }}>Back</button>
                <button type="submit" className="btn btn-primary">Place Order</button>
              </div>
            </aside>
          </>
        )}
      </form>
    </section>
  );
}

import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { categories, deals, heroSlides, products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { SkeletonCardGrid } from '../components/LoadingUI';
import { ChatWidget } from '../components/ChatWidget';
import { useShopSphere } from '../context/ShopSphereContext';
import { formatPrice } from '../utils/format';
import emailjs from '@emailjs/browser';

const emailJsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY
};

export function HomePage() {
  const navigate = useNavigate();
  const { showToast } = useShopSphere();
  const [slideIndex, setSlideIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 450);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSlideIndex((value) => (value + 1) % heroSlides.length);
    }, 5000);
    return () => window.clearInterval(interval);
  }, []);

  const featured = products.slice(0, 4);
  const trending = [...products].sort((a, b) => b.rating - a.rating).slice(0, 6);
  const flashSale = [...products].sort((a, b) => b.discount - a.discount).slice(0, 4);

  return (
    <>
      <section className="hero-section container">
        <div className="hero-carousel">
          <div className="hero-track" style={{ transform: `translateX(-${slideIndex * 100}%)` }}>
            {heroSlides.map((slide, index) => (
              <article className="hero-card" key={`slide-${index}`}>
                <div className="hero-copy">
                  <span className="section-kicker">ShopSphere</span>
                  <h1>{slide.title}</h1>
                  <p>{slide.description}</p>
                  <div className="hero-actions">
                    <Link to="/products" className="btn btn-primary">
                      Browse all products
                    </Link>
                  </div>
                </div>
                <div className="hero-media">
                  <img src={slide.image} alt={slide.title} />
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="hero-dots">
          {heroSlides.map((slide, index) => (
            <button
              key={`dot-${index}`}
              type="button"
              className={index === slideIndex ? 'active' : ''}
              onClick={() => setSlideIndex(index)}
              aria-label={`Show slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      <section className="container metrics-row">
        <article>
          <strong>50+</strong>
          <span>Curated products</span>
        </article>
        <article>
          <strong>5</strong>
          <span>Categories to explore</span>
        </article>
        <article>
          <strong>4.7★</strong>
          <span>Avg. rating</span>
        </article>
        <article>
          <strong>Fast</strong>
          <span>Responsive UX</span>
        </article>
      </section>

      <section className="container section-block">
        <div className="section-header">
          <div>
            <span className="section-kicker">Featured products</span>
            <h2>Popular picks</h2>
            <p className="section-description">Hand-picked products with strong ratings and clear product details to ease your browsing.</p>
          </div>
          <Link to="/products" className="section-link">
            View all
          </Link>
        </div>
        {loading ? (
          <SkeletonCardGrid count={4} />
        ) : (
          <div className="product-grid">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      <section className="container categories-strip section-block">
        <div className="section-header">
          <div>
            <span className="section-kicker">Shop by category</span>
            <h2>Navigate quickly across collections</h2>
            <p className="section-description">Jump to the categories that matter most and find the right product faster.</p>
          </div>
        </div>
        <div className="category-grid">
          {categories.map((category) => {
            const slug = category.toLowerCase().replace(/\s+/g, '-');
            return (
              <Link
                key={category}
                to={`/products?category=${encodeURIComponent(category)}`}
                className="category-card"
                data-category={slug}
              >
                <span>{category}</span>
                <small>Explore now</small>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="container section-block offer-banner-grid">
        {deals.map((deal) => (
          <article key={deal.title} className="offer-banner">
            <span className="section-kicker">Discount offer</span>
            <h3>{deal.title}</h3>
            <p>{deal.detail}</p>
          </article>
        ))}
      </section>

      <section className="container section-block">
        <div className="section-header">
          <div>
            <span className="section-kicker">Trending products</span>
            <h2>Top-rated items customers notice first</h2>
            <p className="section-description">See products with the highest ratings and the most attention right now.</p>
          </div>
        </div>
        {loading ? (
          <SkeletonCardGrid count={6} />
        ) : (
          <div className="product-grid product-grid-wide">
            {trending.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      <section className="container flash-sale section-block">
        <div className="section-header">
          <div>
            <span className="section-kicker">Flash sale</span>
            <h2>Big discounts, limited-time highlights</h2>
            <p className="section-description">Grab the best deals before they disappear and compare prices at a glance.</p>
          </div>
          <div className="flash-count">Ends soon</div>
        </div>
        <div className="flash-grid">
          {flashSale.map((product) => (
            <article
              key={product.id}
              className="flash-card"
              role="button"
              tabIndex={0}
              onClick={() => navigate(`/product/${product.id}`)}
              onKeyDown={(e) => { if (e.key === 'Enter') navigate(`/product/${product.id}`); }}
            >
              <img src={product.image} alt={product.title} />
              <div>
                <h3>{product.title}</h3>
                <p>{product.description}</p>
                <strong>{formatPrice(product.price)}</strong>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container newsletter-section section-block">
        <div>
          <span className="section-kicker">ShopSphere Updates</span>
          <h2>Get deals and product updates in your inbox</h2>
          <p>Stay informed about new arrivals, price drops, and featured collections — no spam, just useful updates.</p>
        </div>
        <NewsletterForm showToast={showToast} />
      </section>
      <ChatWidget />
    </>
  );
}

function NewsletterForm({ showToast }) {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const normalizedEmail = email.trim();
    if (!normalizedEmail) {
      showToast('Please enter an email address.', 'info');
      return;
    }

    if (!emailJsConfig.serviceId || !emailJsConfig.templateId || !emailJsConfig.publicKey) {
      showToast('Email subscriptions are not configured yet. Please try again later.', 'info');
      return;
    }

    setIsSubmitting(true);
    try {
      await emailjs.send(
        emailJsConfig.serviceId,
        emailJsConfig.templateId,
        { to_email: normalizedEmail },
        { publicKey: emailJsConfig.publicKey }
      );
      showToast('Thanks for subscribing to ShopSphere updates. Check your inbox for a welcome email.', 'success');
      setEmail('');
    } catch (error) {
      console.error('Failed to send the ShopSphere subscription email.', error);
      const errorMessage = error?.text || error?.message;
      showToast(
        errorMessage
          ? `EmailJS could not send the welcome email: ${errorMessage}`
          : 'EmailJS could not send the welcome email. Please try again later.',
        'info'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="newsletter-form" onSubmit={handleSubmit}>
      <input type="email" placeholder="Enter your email" value={email} onChange={(event) => setEmail(event.target.value)} />
      <button className="btn btn-primary" type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Subscribing...' : 'Subscribe'}
      </button>
    </form>
  );
}


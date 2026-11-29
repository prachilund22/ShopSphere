import React, { useEffect, useState } from 'react';
import { useShopSphere } from '../context/ShopSphereContext';
import { formatPrice } from '../utils/format';

export default function ImageModal({ open, onClose, product }) {
  const { addToCart } = useShopSphere();
  const [color, setColor] = useState('');
  const [size, setSize] = useState('');
  const [config, setConfig] = useState('');

  useEffect(() => {
    if (open && product) {
      setColor((product.colors && product.colors[0]) || 'Cosmic Orange');
      setSize(product.sizes?.[1] || product.sizes?.[0] || '');
      setConfig((product.configs && product.configs[0]) || 'Without Protect+');
    }
  }, [open, product]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open || !product) return null;

  const colors = product.colors || ['Cosmic Orange', 'Deep Blue', 'Silver'];
  const sizes = product.sizes || [];
  const configs = product.configs || ['With Protect+ AppleCare', 'Without Protect+'];

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        <div className="modal-grid">
          <div className="modal-image-col">
            <img src={product.image} alt={product.title} />
            <div className="modal-thumbs">
              {(product.gallery || [product.image]).map((g, i) => (
                <img key={i} src={g} alt={`${product.title} ${i + 1}`} />
              ))}
            </div>
          </div>

          <div className="modal-info-col">
            <h2>{product.title}</h2>
            <div className="price-row">
              <strong>{formatPrice(product.price)}</strong>
              {product.originalPrice && <span className="original-price">{formatPrice(product.originalPrice)}</span>}
            </div>

            <div className="option-group">
              <div className="option-label">Colour:</div>
              <div className="swatch-list">
                {colors.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className={`swatch ${c === color ? 'active' : ''}`}
                    onClick={() => setColor(c)}
                    aria-pressed={c === color}
                  >
                    {c.charAt(0)}
                  </button>
                ))}
              </div>
            </div>

            {sizes.length > 0 && (
              <div className="option-group">
                <div className="option-label">Size:</div>
                <div className="segmented-list">
                  {sizes.map((s) => (
                    <button key={s} type="button" className={`segmented-item ${s === size ? 'active' : ''}`} onClick={() => setSize(s)} aria-pressed={s === size}>{s}</button>
                  ))}
                </div>
              </div>
            )}

            <div className="option-group">
              <div className="option-label">Configuration:</div>
              <div className="segmented-list">
                {configs.map((c) => (
                  <button key={c} type="button" className={`segmented-item ${c === config ? 'active' : ''}`} onClick={() => setConfig(c)} aria-pressed={c === config}>{c}</button>
                ))}
              </div>
            </div>

            <div className="about">
              <h4>About this item</h4>
              <p>{product.description || 'No additional product description available.'}</p>
            </div>

            <div style={{ marginTop: '1rem', display: 'flex', gap: '0.6rem' }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  addToCart(product.id, 1, { color, size, config });
                  onClose();
                }}
              >Add to Cart</button>
              <button type="button" className="btn btn-ghost" onClick={onClose}>Close</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { formatPrice } from '../utils/format';

export default function ReturnModal({ order, onClose, onSubmit }) {
  // start with nothing selected so user explicitly chooses items to return
  const [selected, setSelected] = useState(() => []);
  const [reason, setReason] = useState('No longer needed');
  const [note, setNote] = useState('');

  const toggleItem = (productId) => {
    setSelected((existing) => {
      const exists = existing.some((it) => it.productId === productId);
      if (exists) return existing.filter((it) => it.productId !== productId);
      // default to full purchased quantity when selecting
      const original = order.items.find((it) => it.productId === productId);
      return [...existing, { productId, quantity: original?.quantity ?? 1 }];
    });
  };

  const setQuantity = (productId, qty) => {
    setSelected((existing) => existing.map((it) => (it.productId === productId ? { ...it, quantity: qty } : it)));
  };

  const handleSubmit = () => {
    if (!selected || selected.length === 0) return;
    const items = selected.map((s) => ({ productId: s.productId, quantity: s.quantity }));
    onSubmit({ items, reason, note });
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <h3>Request return for {order.orderId}</h3>
        <div className="modal-body">
          {order.items.map((it) => (
            <label key={it.productId} className="return-item">
              <input type="checkbox" checked={selected.some((s) => s.productId === it.productId)} onChange={() => toggleItem(it.productId)} />
              <div className="return-item-copy">
                <strong>{it.product.title}</strong>
                <div className="muted small">
                  Purchased: {it.quantity} × {formatPrice(it.price)}
                </div>
              </div>
              {selected.some((s) => s.productId === it.productId) && (
                <div style={{ marginLeft: 'auto' }}>
                  <label className="small muted">Return qty</label>
                  <input
                    type="number"
                    min={1}
                    max={it.quantity}
                    value={selected.find((s) => s.productId === it.productId)?.quantity || 1}
                    onChange={(e) => {
                      const v = Math.max(1, Math.min(it.quantity, Number(e.target.value) || 1));
                      setQuantity(it.productId, v);
                    }}
                    style={{ width: 64 }}
                  />
                </div>
              )}
            </label>
          ))}

          <label className="stacked">
            <div className="label-title">Reason</div>
            <select value={reason} onChange={(e) => setReason(e.target.value)}>
              <option>No longer needed</option>
              <option>Found a better price</option>
              <option>Wrong item delivered</option>
              <option>Damaged/defective</option>
              <option>Other</option>
            </select>
          </label>

          <label className="stacked">
            <div className="label-title">Note (optional)</div>
            <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} />
          </label>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button type="button" className="btn btn-primary" onClick={handleSubmit} disabled={!selected || selected.length === 0}>Request Return</button>
        </div>
      </div>
    </div>
  );
}

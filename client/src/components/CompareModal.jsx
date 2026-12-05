import React from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowRight, ShoppingBag, Scale, Trash2 } from 'lucide-react';
import { useCompare } from '../context/CompareContext';
import { useCart } from '../context/CartContext';
import { HARDWARE_FALLBACK_IMAGE } from '../utils/imageFallback';
import Rating from './Rating';

export const CompareDock = () => {
  const { comparedProducts, removeFromCompare, clearCompare, openCompareModal } = useCompare();

  if (comparedProducts.length === 0) return null;

  return (
    <div
      className="modal-panel animate-fade-in no-print"
      style={{
        position: 'fixed',
        bottom: '20px',
        left: '20px',
        zIndex: 890,
        padding: '10px 14px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        flexWrap: 'wrap',
        maxWidth: 'calc(100vw - 40px)'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div
          style={{
            width: '30px',
            height: '30px',
            borderRadius: 'var(--radius-xs)',
            background: 'var(--accent-cyan-soft)',
            border: '1px solid rgba(34, 211, 238, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--accent-cyan)'
          }}
        >
          <Scale size={15} />
        </div>
        <div>
          <div style={{ fontSize: '0.82rem', fontWeight: 700 }}>Compare</div>
          <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
            {comparedProducts.length}/3 selected
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '6px' }}>
        {comparedProducts.map((p) => (
          <div
            key={p._id}
            style={{
              position: 'relative',
              width: '36px',
              height: '36px',
              borderRadius: 'var(--radius-xs)',
              overflow: 'hidden',
              border: '1px solid var(--border-strong)',
              background: 'var(--bg-secondary)'
            }}
          >
            <img
              src={p.images?.[0] || HARDWARE_FALLBACK_IMAGE}
              alt={p.name}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = HARDWARE_FALLBACK_IMAGE;
              }}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <button
              onClick={() => removeFromCompare(p._id)}
              style={{
                position: 'absolute',
                top: '1px',
                right: '1px',
                width: '14px',
                height: '14px',
                borderRadius: '50%',
                background: 'var(--bg-primary)',
                color: '#fff',
                fontSize: '9px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              title="Remove"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={openCompareModal}
        className="btn btn-primary btn-sm"
        disabled={comparedProducts.length < 2}
      >
        {comparedProducts.length < 2 ? 'Add 1 more' : 'Compare Specs'}
      </button>

      <button
        onClick={clearCompare}
        style={{ color: '#f87171', padding: '4px' }}
        title="Clear comparison"
      >
        <Trash2 size={15} />
      </button>
    </div>
  );
};

export const CompareModal = () => {
  const { comparedProducts, removeFromCompare, isCompareModalOpen, closeCompareModal } = useCompare();
  const { addToCart } = useCart();

  if (!isCompareModalOpen) return null;

  return (
    <div className="modal-backdrop" style={{ zIndex: 9999 }} onClick={closeCompareModal}>
      <div
        className="modal-panel animate-fade-in"
        style={{
          width: '100%',
          maxWidth: '1080px',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            padding: '18px 24px',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: 'var(--bg-secondary)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Scale size={18} color="var(--accent-cyan)" />
            <div>
              <h2 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Side-by-Side Comparison</h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Compare hardware specifications, stock, and pricing.
              </p>
            </div>
          </div>

          <button
            onClick={closeCompareModal}
            className="btn btn-secondary btn-sm"
            style={{ width: '34px', height: '34px', padding: 0 }}
          >
            <X size={16} />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
          {comparedProducts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '56px 20px', color: 'var(--text-muted)' }}>
              No products selected for comparison.
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr>
                    <th className="mono" style={{ width: '190px', padding: '12px', color: 'var(--text-muted)', fontSize: '0.74rem', textTransform: 'uppercase' }}>
                      Model
                    </th>
                    {comparedProducts.map((p) => (
                      <th key={p._id} style={{ minWidth: '240px', padding: '12px', verticalAlign: 'top' }}>
                        <div
                          style={{
                            position: 'relative',
                            background: 'var(--bg-secondary)',
                            padding: '14px',
                            borderRadius: 'var(--radius-sm)',
                            border: '1px solid var(--border-subtle)'
                          }}
                        >
                          <button
                            onClick={() => removeFromCompare(p._id)}
                            style={{
                              position: 'absolute',
                              top: '10px',
                              right: '10px',
                              color: 'var(--text-primary)',
                              background: 'rgba(9, 10, 14, 0.85)',
                              border: '1px solid var(--border-strong)',
                              borderRadius: '50%',
                              width: '24px',
                              height: '24px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center'
                            }}
                            title="Remove"
                          >
                            <X size={13} />
                          </button>
                          <img
                            src={p.images?.[0] || HARDWARE_FALLBACK_IMAGE}
                            alt={p.name}
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = HARDWARE_FALLBACK_IMAGE;
                            }}
                            style={{
                              width: '100%',
                              height: '130px',
                              objectFit: 'cover',
                              borderRadius: 'var(--radius-xs)',
                              marginBottom: '10px'
                            }}
                          />
                          <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--accent-cyan)', textTransform: 'uppercase' }}>
                            {p.category}
                          </div>
                          <div style={{ fontSize: '0.96rem', fontWeight: 700, margin: '4px 0 6px' }}>
                            {p.name}
                          </div>
                          <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '12px' }}>
                            ₹{p.price.toLocaleString('en-IN')}
                          </div>
                          <button
                            onClick={() => {
                              addToCart(p, 1);
                              closeCompareModal();
                            }}
                            className="btn btn-primary btn-sm"
                            style={{ width: '100%' }}
                          >
                            <ShoppingBag size={13} /> Add to Bag
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderTop: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '14px 12px', fontWeight: 600, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                      Rating
                    </td>
                    {comparedProducts.map((p) => (
                      <td key={p._id} style={{ padding: '14px 12px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <Rating value={p.rating} size={14} />
                          <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 600 }}>
                            {p.rating}/5
                          </span>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>({p.numReviews})</span>
                        </div>
                      </td>
                    ))}
                  </tr>

                  <tr style={{ borderTop: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '14px 12px', fontWeight: 600, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                      Brand &amp; Stock
                    </td>
                    {comparedProducts.map((p) => (
                      <td key={p._id} style={{ padding: '14px 12px' }}>
                        <div style={{ fontWeight: 600 }}>{p.brand}</div>
                        <div
                          className="mono"
                          style={{
                            fontSize: '0.76rem',
                            color: p.stock > 0 ? '#34d399' : '#f87171',
                            marginTop: '2px'
                          }}
                        >
                          {p.stock > 0 ? `In Stock (${p.stock} units)` : 'Out of Stock'}
                        </div>
                      </td>
                    ))}
                  </tr>

                  <tr style={{ borderTop: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '14px 12px', fontWeight: 600, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                      Warranty
                    </td>
                    {comparedProducts.map((p) => (
                      <td key={p._id} style={{ padding: '14px 12px', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                        2-Year Official Warranty · 7-Day Replacement
                      </td>
                    ))}
                  </tr>

                  <tr style={{ borderTop: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '14px 12px', fontWeight: 600, fontSize: '0.86rem', color: 'var(--text-secondary)', verticalAlign: 'top' }}>
                      Specifications
                    </td>
                    {comparedProducts.map((p) => (
                      <td key={p._id} style={{ padding: '14px 12px', verticalAlign: 'top' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          {p.specs?.map((spec, i) => (
                            <div
                              key={i}
                              style={{
                                fontSize: '0.8rem',
                                background: 'var(--bg-secondary)',
                                border: '1px solid var(--border-subtle)',
                                padding: '6px 10px',
                                borderRadius: 'var(--radius-xs)'
                              }}
                            >
                              <span style={{ color: 'var(--text-muted)' }}>{spec.key}: </span>
                              <span style={{ fontWeight: 600 }}>{spec.value}</span>
                            </div>
                          ))}
                        </div>
                      </td>
                    ))}
                  </tr>

                  <tr style={{ borderTop: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '14px 12px' }}></td>
                    {comparedProducts.map((p) => (
                      <td key={p._id} style={{ padding: '14px 12px' }}>
                        <Link
                          to={`/product/${p._id}`}
                          onClick={closeCompareModal}
                          className="btn btn-secondary btn-sm"
                          style={{ width: '100%' }}
                        >
                          Open Product Page <ArrowRight size={13} />
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

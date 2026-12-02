import React from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowRight, ShoppingBag, Check, Sparkles, Scale, Trash2 } from 'lucide-react';
import { useCompare } from '../context/CompareContext';
import { useCart } from '../context/CartContext';
import Rating from './Rating';

export const CompareDock = () => {
  const { comparedProducts, removeFromCompare, clearCompare, openCompareModal } = useCompare();

  if (comparedProducts.length === 0) return null;

  return (
    <div
      className="animate-fade-in"
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '90px',
        zIndex: 890,
        background: 'rgba(15, 23, 42, 0.95)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(99, 102, 241, 0.4)',
        borderRadius: '16px',
        padding: '10px 16px',
        boxShadow: '0 12px 35px rgba(0,0,0,0.6), 0 0 20px rgba(99,102,241,0.25)',
        display: 'flex',
        alignItems: 'center',
        gap: '14px'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div
          style={{
            width: '32px',
            height: '32px',
            borderRadius: '8px',
            background: 'rgba(99, 102, 241, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--accent-primary)'
          }}
        >
          <Scale size={16} />
        </div>
        <div>
          <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#f8fafc' }}>
            Compare Hardware
          </div>
          <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
            {comparedProducts.length} of 3 selected
          </div>
        </div>
      </div>

      {/* Mini Product Avatars */}
      <div style={{ display: 'flex', gap: '6px' }}>
        {comparedProducts.map((p) => (
          <div
            key={p._id}
            style={{
              position: 'relative',
              width: '38px',
              height: '38px',
              borderRadius: '8px',
              overflow: 'hidden',
              border: '1px solid rgba(255,255,255,0.15)',
              background: '#0d131f'
            }}
          >
            <img src={p.images?.[0]} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <button
              onClick={() => removeFromCompare(p._id)}
              style={{
                position: 'absolute',
                top: '1px',
                right: '1px',
                width: '14px',
                height: '14px',
                borderRadius: '50%',
                background: 'rgba(0,0,0,0.85)',
                color: '#fff',
                fontSize: '9px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 0,
                cursor: 'pointer'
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
        style={{ padding: '6px 14px', fontSize: '0.82rem' }}
        disabled={comparedProducts.length < 2}
      >
        {comparedProducts.length < 2 ? 'Select 1 more' : 'Compare Side-by-Side'}
      </button>

      <button
        onClick={clearCompare}
        style={{
          background: 'transparent',
          color: '#f87171',
          padding: '4px',
          cursor: 'pointer'
        }}
        title="Clear comparison"
      >
        <Trash2 size={15} />
      </button>
    </div>
  );
};

export const CompareModal = () => {
  const { comparedProducts, removeFromCompare, clearCompare, isCompareModalOpen, closeCompareModal } = useCompare();
  const { addToCart } = useCart();

  if (!isCompareModalOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: 'rgba(5, 8, 15, 0.85)',
        backdropFilter: 'blur(16px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px'
      }}
    >
      <div
        className="glass-card animate-fade-in"
        style={{
          width: '100%',
          maxWidth: '1100px',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: '20px',
          overflow: 'hidden',
          border: '1px solid rgba(99, 102, 241, 0.4)',
          background: '#0d1322'
        }}
      >
        {/* Modal Header */}
        <div
          style={{
            padding: '20px 28px',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: 'rgba(20, 27, 44, 0.6)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'rgba(99, 102, 241, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent-primary)'
              }}
            >
              <Scale size={20} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.35rem', fontWeight: 800 }}>Side-by-Side Hardware Comparison</h2>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                Compare tech specs, verified performance metrics, and pricing directly.
              </p>
            </div>
          </div>

          <button
            onClick={closeCompareModal}
            className="btn btn-secondary btn-sm"
            style={{ borderRadius: '50%', width: '36px', height: '36px', padding: 0 }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Content / Comparison Grid */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '28px' }}>
          {comparedProducts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
              No products selected for comparison.
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr>
                    <th style={{ width: '220px', padding: '16px', color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase' }}>
                      Product Overview
                    </th>
                    {comparedProducts.map((p) => (
                      <th key={p._id} style={{ minWidth: '260px', padding: '16px', verticalAlign: 'top' }}>
                        <div style={{ position: 'relative', background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
                          <button
                            onClick={() => removeFromCompare(p._id)}
                            style={{
                              position: 'absolute',
                              top: '10px',
                              right: '10px',
                              background: 'transparent',
                              color: 'var(--text-muted)',
                              cursor: 'pointer'
                            }}
                            title="Remove from comparison"
                          >
                            <X size={16} />
                          </button>
                          <img
                            src={p.images?.[0]}
                            alt={p.name}
                            style={{ width: '100%', height: '140px', objectFit: 'cover', borderRadius: '8px', marginBottom: '12px' }}
                          />
                          <div style={{ fontSize: '0.75rem', color: '#a5b4fc', textTransform: 'uppercase', fontWeight: 700 }}>
                            {p.category}
                          </div>
                          <div style={{ fontSize: '1rem', fontWeight: 800, margin: '4px 0 8px', color: '#f8fafc' }}>
                            {p.name}
                          </div>
                          <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--accent-primary)', marginBottom: '12px' }}>
                            ₹{p.price.toLocaleString('en-IN')}
                          </div>
                          <button
                            onClick={() => {
                              addToCart(p, 1);
                              closeCompareModal();
                            }}
                            className="btn btn-primary btn-sm"
                            style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                          >
                            <ShoppingBag size={14} /> Add to Cart
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {/* Rating row */}
                  <tr style={{ borderTop: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '16px', fontWeight: 700, fontSize: '0.88rem', color: '#cbd5e1' }}>
                      Community Rating
                    </td>
                    {comparedProducts.map((p) => (
                      <td key={p._id} style={{ padding: '16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <Rating value={p.rating} size={15} />
                          <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>{p.rating} / 5</span>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>({p.numReviews} reviews)</span>
                        </div>
                      </td>
                    ))}
                  </tr>

                  {/* Brand & Stock */}
                  <tr style={{ borderTop: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '16px', fontWeight: 700, fontSize: '0.88rem', color: '#cbd5e1' }}>
                      Brand & Availability
                    </td>
                    {comparedProducts.map((p) => (
                      <td key={p._id} style={{ padding: '16px' }}>
                        <div style={{ fontWeight: 600, color: '#f8fafc' }}>{p.brand}</div>
                        <div style={{ fontSize: '0.8rem', color: p.stock > 0 ? '#10b981' : '#ef4444', marginTop: '2px' }}>
                          {p.stock > 0 ? `In Stock (${p.stock} units)` : 'Out of Stock'}
                        </div>
                      </td>
                    ))}
                  </tr>

                  {/* Warranty & Returns */}
                  <tr style={{ borderTop: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '16px', fontWeight: 700, fontSize: '0.88rem', color: '#cbd5e1' }}>
                      Nexus Warranty
                    </td>
                    {comparedProducts.map((p) => (
                      <td key={p._id} style={{ padding: '16px', fontSize: '0.85rem', color: '#94a3b8' }}>
                        2-Year Direct Replacement + 7-Day Doorstep Returns
                      </td>
                    ))}
                  </tr>

                  {/* Technical Specs Breakdown */}
                  <tr style={{ borderTop: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '16px', fontWeight: 700, fontSize: '0.88rem', color: '#cbd5e1', verticalAlign: 'top' }}>
                      Key Specifications
                    </td>
                    {comparedProducts.map((p) => (
                      <td key={p._id} style={{ padding: '16px', verticalAlign: 'top' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          {p.specs?.map((spec, i) => (
                            <div key={i} style={{ fontSize: '0.82rem', background: 'rgba(255,255,255,0.03)', padding: '6px 10px', borderRadius: '6px' }}>
                              <span style={{ color: 'var(--text-muted)' }}>{spec.key}: </span>
                              <span style={{ fontWeight: 600, color: '#f8fafc' }}>{spec.value}</span>
                            </div>
                          ))}
                        </div>
                      </td>
                    ))}
                  </tr>

                  {/* Actions Row */}
                  <tr style={{ borderTop: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '16px' }}></td>
                    {comparedProducts.map((p) => (
                      <td key={p._id} style={{ padding: '16px' }}>
                        <Link
                          to={`/product/${p._id}`}
                          onClick={closeCompareModal}
                          className="btn btn-secondary btn-sm"
                          style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                        >
                          View Full Details <ArrowRight size={14} />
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

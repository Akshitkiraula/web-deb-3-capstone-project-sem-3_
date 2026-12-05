import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ShoppingBag, Heart, Check, ArrowRight } from 'lucide-react';
import Rating from './Rating';
import { useCart } from '../context/CartContext';
import { useNotification } from '../context/NotificationContext';
import { HARDWARE_FALLBACK_IMAGE } from '../utils/imageFallback';

const QuickViewModal = ({ product, onClose }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const { showToast } = useNotification();
  const [selectedImg, setSelectedImg] = useState(product?.images?.[0] || HARDWARE_FALLBACK_IMAGE);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const inWishlist = isInWishlist(product._id);
  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    showToast('Added to bag', `${quantity}× ${product.name} added to your shopping bag`, 'success');
    setTimeout(() => setAdded(false), 1500);
  };

  const handleWishlist = () => {
    toggleWishlist(product);
    if (!inWishlist) {
      showToast('Saved to wishlist', `${product.name} saved for later`, 'success');
    } else {
      showToast('Removed from wishlist', `${product.name} removed`, 'info');
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-panel animate-fade-in"
        style={{
          width: '100%',
          maxWidth: '840px',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '28px',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="btn btn-secondary btn-sm"
          style={{
            position: 'absolute',
            top: '18px',
            right: '18px',
            width: '34px',
            height: '34px',
            padding: 0
          }}
          aria-label="Close quick view"
        >
          <X size={16} />
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '28px' }}>
          {/* Gallery */}
          <div>
            <div
              className="studio-vignette"
              style={{
                width: '100%',
                height: '310px',
                borderRadius: 'var(--radius-sm)',
                overflow: 'hidden',
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
                marginBottom: '10px'
              }}
            >
              <img
                src={selectedImg || product.images?.[0] || HARDWARE_FALLBACK_IMAGE}
                alt={product.name}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = HARDWARE_FALLBACK_IMAGE;
                }}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            {product.images && product.images.length > 1 && (
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImg(img)}
                    style={{
                      width: '54px',
                      height: '54px',
                      borderRadius: 'var(--radius-xs)',
                      overflow: 'hidden',
                      border: selectedImg === img ? '2px solid var(--accent-signal)' : '1px solid var(--border-subtle)',
                      padding: 0,
                      background: 'var(--bg-secondary)'
                    }}
                  >
                    <img
                      src={img}
                      alt=""
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = HARDWARE_FALLBACK_IMAGE;
                      }}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', paddingRight: '38px', gap: '8px', flexWrap: 'wrap' }}>
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent-cyan)', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.06em' }}>
                {product.category}
              </span>
              <span className={`badge ${product.stock > 0 ? 'badge-success' : 'badge-danger'}`}>
                {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
              </span>
            </div>

            <h2 style={{ fontSize: '1.4rem', fontWeight: 700, lineHeight: 1.25, marginBottom: '10px' }}>
              {product.name}
            </h2>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
              <Rating value={product.rating} size={14} />
              <span className="mono" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {product.rating} ({product.numReviews} reviews)
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', marginBottom: '14px', flexWrap: 'wrap' }}>
              <span className="mono" style={{ fontSize: '1.6rem', fontWeight: 700 }}>
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {discountPercent && (
                <>
                  <span className="mono" style={{ color: 'var(--text-muted)', textDecoration: 'line-through', fontSize: '0.96rem' }}>
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="badge badge-signal">-{discountPercent}%</span>
                </>
              )}
            </div>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6, marginBottom: '18px' }}>
              {product.description}
            </p>

            {product.specs && product.specs.length > 0 && (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '10px',
                  marginBottom: '18px',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-subtle)',
                  padding: '12px',
                  borderRadius: 'var(--radius-sm)'
                }}
              >
                {product.specs.slice(0, 4).map((spec, i) => (
                  <div key={i} style={{ fontSize: '0.78rem' }}>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>{spec.key}</div>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{spec.value}</div>
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: 'flex', gap: '10px', marginTop: 'auto', alignItems: 'center' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  background: 'var(--bg-secondary)',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-strong)'
                }}
              >
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  style={{ padding: '8px 12px', color: 'var(--text-primary)' }}
                >
                  -
                </button>
                <span className="mono" style={{ padding: '0 8px', fontWeight: 700 }}>
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock || 99, q + 1))}
                  style={{ padding: '8px 12px', color: 'var(--text-primary)' }}
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className={`btn ${added ? 'btn-success' : 'btn-primary'}`}
                style={{ flex: 1 }}
                disabled={product.stock <= 0}
              >
                {added ? (
                  <>
                    <Check size={15} /> Added
                  </>
                ) : (
                  <>
                    <ShoppingBag size={15} /> Add · ₹{(product.price * quantity).toLocaleString('en-IN')}
                  </>
                )}
              </button>

              <button onClick={handleWishlist} className="btn btn-secondary" title="Wishlist" aria-label="Wishlist">
                <Heart
                  size={16}
                  fill={inWishlist ? 'var(--accent-signal)' : 'none'}
                  stroke={inWishlist ? 'var(--accent-signal)' : 'currentColor'}
                />
              </button>
            </div>

            <Link
              to={`/product/${product._id}`}
              onClick={onClose}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.84rem',
                color: 'var(--accent-cyan)',
                marginTop: '14px',
                fontWeight: 600
              }}
            >
              View full specifications <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;

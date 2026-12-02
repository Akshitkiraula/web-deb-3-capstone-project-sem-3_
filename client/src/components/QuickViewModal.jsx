import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ShoppingBag, Heart, Check, Star, ShieldCheck, Truck, ArrowRight } from 'lucide-react';
import Rating from './Rating';
import { useCart } from '../context/CartContext';
import { useNotification } from '../context/NotificationContext';

const QuickViewModal = ({ product, onClose }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const { showToast } = useNotification();
  const [selectedImg, setSelectedImg] = useState(product?.images?.[0] || '');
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
    showToast('Added to Cart! 🛒', `${quantity}x ${product.name} added`, 'success');
    setTimeout(() => setAdded(false), 1500);
  };

  const handleWishlist = () => {
    toggleWishlist(product);
    if (!inWishlist) {
      showToast('Saved to Wishlist! ❤️', `${product.name} saved for later`, 'success');
    } else {
      showToast('Removed from Wishlist', `${product.name} removed`, 'info');
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9998,
        background: 'rgba(5, 8, 15, 0.85)',
        backdropFilter: 'blur(16px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}
      onClick={onClose}
    >
      <div
        className="glass-card animate-fade-in"
        style={{
          width: '100%',
          maxWidth: '840px',
          maxHeight: '90vh',
          overflowY: 'auto',
          borderRadius: '20px',
          background: '#0d1322',
          border: '1px solid rgba(99, 102, 241, 0.4)',
          padding: '32px',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-muted)',
            cursor: 'pointer'
          }}
        >
          <X size={18} />
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
          {/* Gallery View */}
          <div>
            <div
              style={{
                width: '100%',
                height: '320px',
                borderRadius: '12px',
                overflow: 'hidden',
                background: '#070b13',
                marginBottom: '12px'
              }}
            >
              <img
                src={selectedImg || product.images?.[0]}
                alt={product.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            {product.images && product.images.length > 1 && (
              <div style={{ display: 'flex', gap: '8px' }}>
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImg(img)}
                    style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      border: selectedImg === img ? '2px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
                      padding: 0,
                      cursor: 'pointer',
                      background: '#070b13'
                    }}
                  >
                    <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.8rem', color: '#a5b4fc', textTransform: 'uppercase', fontWeight: 700 }}>
                {product.category}
              </span>
              <span className={`badge ${product.stock > 0 ? 'badge-success' : 'badge-danger'}`}>
                {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
              </span>
            </div>

            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, lineHeight: 1.3, marginBottom: '10px' }}>
              {product.name}
            </h2>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <Rating value={product.rating} size={15} />
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                {product.rating} ({product.numReviews} verified reviews)
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', marginBottom: '16px' }}>
              <span style={{ fontSize: '1.8rem', fontWeight: 800, color: '#f8fafc' }}>
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {discountPercent && (
                <>
                  <span style={{ color: 'var(--text-muted)', textDecoration: 'line-through', fontSize: '1.1rem' }}>
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="badge badge-primary">-{discountPercent}% OFF</span>
                </>
              )}
            </div>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '20px' }}>
              {product.description}
            </p>

            {/* Specs Snippet */}
            {product.specs && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '20px', background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px' }}>
                {product.specs.slice(0, 4).map((spec, i) => (
                  <div key={i} style={{ fontSize: '0.8rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>{spec.key}: </span>
                    <span style={{ fontWeight: 600, color: '#f8fafc' }}>{spec.value}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Actions: Quantity + Add To Cart + Wishlist */}
            <div style={{ display: 'flex', gap: '12px', marginTop: 'auto', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(255,255,255,0.06)', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  style={{ padding: '8px 12px', background: 'transparent', color: '#fff', cursor: 'pointer' }}
                >
                  -
                </button>
                <span style={{ padding: '0 8px', fontWeight: 700 }}>{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  style={{ padding: '8px 12px', background: 'transparent', color: '#fff', cursor: 'pointer' }}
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
                    <Check size={16} /> Added!
                  </>
                ) : (
                  <>
                    <ShoppingBag size={16} /> Add to Bag (₹{(product.price * quantity).toLocaleString('en-IN')})
                  </>
                )}
              </button>

              <button
                onClick={handleWishlist}
                className="btn btn-secondary"
                title="Save to Wishlist"
              >
                <Heart
                  size={18}
                  fill={inWishlist ? '#ec4899' : 'none'}
                  stroke={inWishlist ? '#ec4899' : 'currentColor'}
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
                fontSize: '0.85rem',
                color: 'var(--accent-primary)',
                marginTop: '16px',
                fontWeight: 600
              }}
            >
              Open Complete Technical Specs Page <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;

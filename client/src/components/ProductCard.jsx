import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Check, Eye, Scale } from 'lucide-react';
import Rating from './Rating';
import { useCart } from '../context/CartContext';
import { useNotification } from '../context/NotificationContext';
import { useCompare } from '../context/CompareContext';
import { HARDWARE_FALLBACK_IMAGE } from '../utils/imageFallback';
import QuickViewModal from './QuickViewModal';

const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const { showToast } = useNotification();
  const { addToCompare, isInCompare } = useCompare();
  const [added, setAdded] = useState(false);
  const [showQuickView, setShowQuickView] = useState(false);
  const inWishlist = isInWishlist(product._id);
  const compared = isInCompare(product._id);

  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setAdded(true);
    showToast('Added to bag', `${product.name} is in your shopping bag`, 'success');
    setTimeout(() => setAdded(false), 1400);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    if (!inWishlist) {
      showToast('Saved to wishlist', `${product.name} saved for later`, 'success');
    } else {
      showToast('Removed from wishlist', `${product.name} removed`, 'info');
    }
  };

  const handleCompare = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCompare(product);
  };

  const handleQuickViewOpen = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setShowQuickView(true);
  };

  const stockLabel =
    product.stock <= 0 ? 'OUT OF STOCK' : product.stock <= 5 ? `LOW STOCK · ${product.stock}` : 'IN STOCK';
  const stockColor =
    product.stock <= 0 ? '#f87171' : product.stock <= 5 ? '#fbbf24' : '#34d399';

  return (
    <>
      <div
        className="surface-card surface-card-interactive"
        style={{
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative'
        }}
      >
        {/* Top Tag & Floating Utility Dock */}
        <div
          style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            right: '12px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            zIndex: 2,
            pointerEvents: 'none'
          }}
        >
          <div style={{ pointerEvents: 'auto' }}>
            {discountPercent ? (
              <span
                className="mono"
                style={{
                  display: 'inline-block',
                  padding: '3px 8px',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  background: 'var(--accent-signal)',
                  color: '#fff',
                  borderRadius: 'var(--radius-xs)',
                  boxShadow: '0 2px 10px rgba(255, 92, 40, 0.35)'
                }}
              >
                -{discountPercent}%
              </span>
            ) : (
              <span
                className="mono"
                style={{
                  display: 'inline-block',
                  padding: '3px 8px',
                  fontSize: '0.66rem',
                  fontWeight: 600,
                  background: 'rgba(9, 10, 14, 0.78)',
                  backdropFilter: 'blur(6px)',
                  color: 'var(--text-secondary)',
                  border: '1px solid var(--border-strong)',
                  borderRadius: 'var(--radius-xs)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em'
                }}
              >
                {product.category}
              </span>
            )}
          </div>

          <div style={{ display: 'flex', gap: '6px', pointerEvents: 'auto' }}>
            <button
              onClick={handleQuickViewOpen}
              style={{
                background: 'rgba(9, 10, 14, 0.8)',
                backdropFilter: 'blur(6px)',
                border: '1px solid var(--border-strong)',
                borderRadius: 'var(--radius-xs)',
                width: '30px',
                height: '30px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-primary)'
              }}
              title="Quick View"
              aria-label="Quick View"
            >
              <Eye size={14} />
            </button>

            <button
              onClick={handleCompare}
              style={{
                background: compared ? 'var(--accent-cyan)' : 'rgba(9, 10, 14, 0.8)',
                backdropFilter: 'blur(6px)',
                border: compared ? '1px solid var(--accent-cyan)' : '1px solid var(--border-strong)',
                borderRadius: 'var(--radius-xs)',
                width: '30px',
                height: '30px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: compared ? 'var(--text-inverse)' : 'var(--text-primary)'
              }}
              title={compared ? 'Added to comparison' : 'Compare specs'}
              aria-label="Compare product"
            >
              <Scale size={14} />
            </button>

            <button
              onClick={handleWishlist}
              style={{
                background: 'rgba(9, 10, 14, 0.8)',
                backdropFilter: 'blur(6px)',
                border: inWishlist ? '1px solid var(--accent-signal)' : '1px solid var(--border-strong)',
                borderRadius: 'var(--radius-xs)',
                width: '30px',
                height: '30px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: inWishlist ? 'var(--accent-signal)' : 'var(--text-primary)'
              }}
              title={inWishlist ? 'Remove from wishlist' : 'Save to wishlist'}
              aria-label="Wishlist"
            >
              <Heart
                size={14}
                fill={inWishlist ? 'var(--accent-signal)' : 'none'}
                stroke={inWishlist ? 'var(--accent-signal)' : 'currentColor'}
              />
            </button>
          </div>
        </div>

        {/* Product Image Stage with Studio Vignette */}
        <Link to={`/product/${product._id}`} style={{ display: 'block', overflow: 'hidden' }}>
          <div
            className="studio-vignette"
            style={{
              width: '100%',
              height: '232px',
              backgroundColor: 'var(--bg-secondary)',
              position: 'relative',
              overflow: 'hidden',
              borderBottom: '1px solid var(--border-subtle)'
            }}
          >
            <img
              src={product.images?.[0] || HARDWARE_FALLBACK_IMAGE}
              alt={product.name}
              onLoad={(e) => {
                if (e.currentTarget.naturalWidth === 0) {
                  e.currentTarget.src = HARDWARE_FALLBACK_IMAGE;
                }
              }}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = HARDWARE_FALLBACK_IMAGE;
              }}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 0.35s ease',
                opacity: 0.94
              }}
              onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.04)')}
              onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, rgba(9,10,14,0.18) 0%, transparent 40%, rgba(9,10,14,0.55) 100%)',
                pointerEvents: 'none'
              }}
            />
          </div>
        </Link>

        {/* Card Content */}
        <div style={{ padding: '16px 18px 18px', display: 'flex', flexDirection: 'column', flex: 1 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '6px',
              gap: '8px'
            }}
          >
            <span
              className="mono"
              style={{
                fontSize: '0.7rem',
                color: 'var(--accent-cyan)',
                textTransform: 'uppercase',
                letterSpacing: '0.07em',
                fontWeight: 600
              }}
            >
              {product.brand || 'Nexus'}
            </span>
            <Rating value={product.rating} text={`(${product.numReviews})`} size={12} />
          </div>

          <Link to={`/product/${product._id}`}>
            <h3
              style={{
                fontSize: '0.98rem',
                fontWeight: 600,
                color: 'var(--text-primary)',
                lineHeight: 1.38,
                marginBottom: '10px',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                minHeight: '2.76em'
              }}
            >
              {product.name}
            </h3>
          </Link>

          <div
            className="mono"
            style={{
              fontSize: '0.68rem',
              color: stockColor,
              letterSpacing: '0.06em',
              marginBottom: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <span
              style={{
                width: '5px',
                height: '5px',
                borderRadius: '50%',
                background: stockColor,
                display: 'inline-block'
              }}
            />
            {stockLabel}
          </div>

          {/* Price & Add CTA */}
          <div
            style={{
              marginTop: 'auto',
              paddingTop: '12px',
              borderTop: '1px solid var(--border-subtle)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <div>
              <div
                className="mono"
                style={{ fontSize: '1.12rem', fontWeight: 700, color: 'var(--text-primary)' }}
              >
                ₹{product.price.toLocaleString('en-IN')}
              </div>
              {product.originalPrice > product.price && (
                <div
                  className="mono"
                  style={{
                    fontSize: '0.74rem',
                    color: 'var(--text-muted)',
                    textDecoration: 'line-through'
                  }}
                >
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </div>
              )}
            </div>

            <button
              onClick={handleAddToCart}
              className={`btn btn-sm ${added ? 'btn-success' : 'btn-primary'}`}
              disabled={product.stock <= 0}
            >
              {added ? (
                <>
                  <Check size={14} /> Added
                </>
              ) : product.stock <= 0 ? (
                'Sold Out'
              ) : (
                <>
                  <ShoppingBag size={14} /> Add
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {showQuickView && <QuickViewModal product={product} onClose={() => setShowQuickView(false)} />}
    </>
  );
};

export default ProductCard;

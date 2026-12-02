import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Check, Eye, Scale } from 'lucide-react';
import Rating from './Rating';
import { useCart } from '../context/CartContext';
import { useNotification } from '../context/NotificationContext';
import { useCompare } from '../context/CompareContext';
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
    showToast('Added to Cart! 🛒', `${product.name} is now in your bag`, 'success');
    setTimeout(() => setAdded(false), 1400);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    if (!inWishlist) {
      showToast('Saved to Wishlist! ❤️', `${product.name} saved for later`, 'success');
    } else {
      showToast('Removed from Wishlist', `${product.name} removed`, 'info');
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

  return (
    <>
      <div
        className="glass-card"
        style={{
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative'
        }}
      >
        {/* Top badges & Floating Actions */}
        <div
          style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            right: '12px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            zIndex: 2
          }}
        >
          {discountPercent ? (
            <span className="badge badge-primary">-{discountPercent}% OFF</span>
          ) : (
            <span className="badge" style={{ background: 'rgba(255,255,255,0.1)', color: '#fff' }}>
              {product.category}
            </span>
          )}

          <div style={{ display: 'flex', gap: '6px' }}>
            {/* Quick View Button */}
            <button
              onClick={handleQuickViewOpen}
              style={{
                background: 'rgba(15, 23, 42, 0.75)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                borderRadius: '50%',
                width: '32px',
                height: '32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                backdropFilter: 'blur(8px)',
                color: '#e2e8f0',
                transition: 'all 0.2s ease'
              }}
              title="Quick View"
            >
              <Eye size={15} />
            </button>

            {/* Compare Button */}
            <button
              onClick={handleCompare}
              style={{
                background: compared ? 'rgba(99, 102, 241, 0.35)' : 'rgba(15, 23, 42, 0.75)',
                border: compared ? '1px solid var(--accent-primary)' : '1px solid rgba(255, 255, 255, 0.15)',
                borderRadius: '50%',
                width: '32px',
                height: '32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                backdropFilter: 'blur(8px)',
                color: compared ? 'var(--accent-primary)' : '#e2e8f0',
                transition: 'all 0.2s ease'
              }}
              title={compared ? 'In comparison dock' : 'Add to compare'}
            >
              <Scale size={15} />
            </button>

            {/* Wishlist Button */}
            <button
              onClick={handleWishlist}
              style={{
                background: inWishlist ? 'rgba(236, 72, 153, 0.25)' : 'rgba(15, 23, 42, 0.75)',
                border: inWishlist ? '1px solid #ec4899' : '1px solid rgba(255, 255, 255, 0.15)',
                borderRadius: '50%',
                width: '32px',
                height: '32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                backdropFilter: 'blur(8px)',
                transition: 'all 0.2s ease'
              }}
              title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <Heart
                size={16}
                fill={inWishlist ? '#ec4899' : 'none'}
                stroke={inWishlist ? '#ec4899' : '#fff'}
              />
            </button>
          </div>
        </div>

        {/* Image container */}
        <Link to={`/product/${product._id}`} style={{ display: 'block', overflow: 'hidden' }}>
          <div
            style={{
              width: '100%',
              height: '240px',
              background: '#0d131f',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <img
              src={product.images?.[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e'}
              alt={product.name}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 0.4s ease'
              }}
              onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.06)')}
              onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            />
          </div>
        </Link>

        {/* Card Body */}
        <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {product.brand || 'Nexus'}
            </span>
            <Rating value={product.rating} text={`(${product.numReviews})`} size={14} />
          </div>

          <Link to={`/product/${product._id}`}>
            <h3
              style={{
                fontSize: '1.05rem',
                fontWeight: 700,
                color: 'var(--text-primary)',
                lineHeight: 1.4,
                marginBottom: '10px',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                minHeight: '2.8em'
              }}
            >
              {product.name}
            </h3>
          </Link>

          {/* Pricing & CTA */}
          <div style={{ marginTop: 'auto', paddingTop: '12px', borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#f8fafc' }}>
                ₹{product.price.toLocaleString('en-IN')}
              </div>
              {product.originalPrice > product.price && (
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </div>
              )}
            </div>

            <button
              onClick={handleAddToCart}
              className={`btn btn-sm ${added ? 'btn-success' : 'btn-primary'}`}
              style={{ borderRadius: 'var(--radius-sm)' }}
              disabled={product.stock <= 0}
            >
              {added ? (
                <>
                  <Check size={16} /> Added
                </>
              ) : product.stock <= 0 ? (
                'Sold Out'
              ) : (
                <>
                  <ShoppingBag size={16} /> Add
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      {showQuickView && (
        <QuickViewModal product={product} onClose={() => setShowQuickView(false)} />
      )}
    </>
  );
};

export default ProductCard;

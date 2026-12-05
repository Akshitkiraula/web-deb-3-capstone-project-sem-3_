import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNotification } from '../context/NotificationContext';
import { HARDWARE_FALLBACK_IMAGE } from '../utils/imageFallback';

const WishlistPage = () => {
  const { wishlist, toggleWishlist, addToCart } = useCart();
  const { showToast } = useNotification();

  if (wishlist.length === 0) {
    return (
      <div className="container animate-fade-in" style={{ padding: '72px 24px', textAlign: 'center' }}>
        <div
          className="surface-card"
          style={{ maxWidth: '480px', margin: '0 auto', padding: '56px 30px' }}
        >
          <div
            style={{
              width: '58px',
              height: '58px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-strong)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 18px',
              color: 'var(--accent-signal)'
            }}
          >
            <Heart size={26} />
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '8px' }}>
            Your Wishlist is Empty
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '24px' }}>
            Save hardware you are comparing or planning to order later.
          </p>
          <Link to="/shop" className="btn btn-primary">
            Explore Catalog <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px 64px' }}>
      <div
        style={{
          marginBottom: '28px',
          paddingBottom: '20px',
          borderBottom: '1px solid var(--border-subtle)'
        }}
      >
        <div className="section-kicker" style={{ marginBottom: '6px' }}>
          Saved Hardware
        </div>
        <h1 style={{ fontSize: '1.9rem', fontWeight: 700, letterSpacing: '-0.025em' }}>
          Wishlist ({wishlist.length})
        </h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: '20px' }}>
        {wishlist.map((item) => (
          <div
            key={item._id}
            className="surface-card surface-card-interactive"
            style={{ padding: '16px', display: 'flex', flexDirection: 'column' }}
          >
            <Link to={`/product/${item._id}`}>
              <div
                className="studio-vignette"
                style={{
                  width: '100%',
                  height: '200px',
                  borderRadius: 'var(--radius-sm)',
                  overflow: 'hidden',
                  backgroundColor: 'var(--bg-secondary)',
                  border: '1px solid var(--border-subtle)',
                  marginBottom: '14px'
                }}
              >
                <img
                  src={item.images?.[0] || HARDWARE_FALLBACK_IMAGE}
                  alt={item.name}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = HARDWARE_FALLBACK_IMAGE;
                  }}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            </Link>

            <span
              className="mono"
              style={{ fontSize: '0.7rem', color: 'var(--accent-cyan)', textTransform: 'uppercase' }}
            >
              {item.category}
            </span>
            <Link to={`/product/${item._id}`}>
              <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: '4px 0 10px', lineHeight: 1.35 }}>
                {item.name}
              </h3>
            </Link>

            <div className="mono" style={{ fontSize: '1.12rem', fontWeight: 700, marginBottom: '16px' }}>
              ₹{item.price.toLocaleString('en-IN')}
            </div>

            <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
              <button
                onClick={() => {
                  addToCart(item, 1);
                  toggleWishlist(item);
                  showToast('Moved to bag', `${item.name} added to your shopping bag`, 'success');
                }}
                className="btn btn-primary btn-sm"
                style={{ flex: 1 }}
              >
                <ShoppingBag size={14} /> Move to Bag
              </button>
              <button
                onClick={() => {
                  toggleWishlist(item);
                  showToast('Removed from wishlist', `${item.name} removed`, 'info');
                }}
                className="btn btn-danger btn-sm"
                title="Remove"
                aria-label="Remove from wishlist"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WishlistPage;

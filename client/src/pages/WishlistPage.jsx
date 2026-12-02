import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNotification } from '../context/NotificationContext';

const WishlistPage = () => {
  const { wishlist, toggleWishlist, addToCart } = useCart();
  const { showToast } = useNotification();

  if (wishlist.length === 0) {
    return (
      <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
        <div className="glass-card" style={{ maxWidth: '500px', margin: '0 auto', padding: '60px 30px', borderRadius: 'var(--radius-lg)' }}>
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'rgba(236,72,153,0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 20px',
              color: '#ec4899'
            }}
          >
            <Heart size={30} />
          </div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '8px' }}>Your Wishlist is Empty</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
            Save items you desire so you can review them or purchase them later.
          </p>
          <Link to="/shop" className="btn btn-primary">
            Explore Hardware <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '8px' }}>
          My Saved Wishlist ({wishlist.length})
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Your handpicked selection of top tier hardware and gadgets.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
        {wishlist.map((item) => (
          <div key={item._id} className="glass-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ width: '100%', height: '200px', borderRadius: '8px', overflow: 'hidden', background: '#0d131f', marginBottom: '14px' }}>
              <img src={item.images?.[0]} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>

            <span style={{ fontSize: '0.75rem', color: '#a5b4fc', textTransform: 'uppercase', fontWeight: 700 }}>
              {item.category}
            </span>
            <Link to={`/product/${item._id}`}>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, margin: '4px 0 10px', lineHeight: 1.3 }}>
                {item.name}
              </h4>
            </Link>

            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#f8fafc', marginBottom: '16px' }}>
              ₹{item.price.toLocaleString('en-IN')}
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: 'auto' }}>
              <button
                onClick={() => {
                  addToCart(item, 1);
                  toggleWishlist(item);
                  showToast('Moved to Cart! 🛒', `${item.name} transferred from wishlist.`, 'success');
                }}
                className="btn btn-primary btn-sm"
                style={{ flex: 1 }}
              >
                <ShoppingBag size={14} /> Move to Cart
              </button>
              <button
                onClick={() => {
                  toggleWishlist(item);
                  showToast('Removed from Wishlist', `${item.name} removed.`, 'info');
                }}
                className="btn btn-secondary btn-sm"
                title="Remove"
              >
                <Trash2 size={14} color="#f87171" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WishlistPage;

import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Heart, ShoppingBag, ShieldCheck, Truck, RotateCcw, Check, Star,
  ArrowLeft, MapPin, Zap, Flame, Clock, Award, CheckCircle2, Scale
} from 'lucide-react';
import api from '../services/api';
import Rating from '../components/Rating';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { useCompare } from '../context/CompareContext';

const ProductDetailPage = () => {
  const { id } = useParams();
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const { addToCompare, isInCompare } = useCompare();
  const { user } = useAuth();
  const { showToast } = useNotification();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [selectedImage, setSelectedImage] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [loading, setLoading] = useState(true);

  // Pincode Delivery Estimator
  const [pincode, setPincode] = useState('110001');
  const [pincodeResult, setPincodeResult] = useState({
    checked: true,
    city: 'New Delhi / NCR',
    date: 'Wednesday, 3 Dec',
    cod: true
  });

  // Recently Viewed Items
  const [recentlyViewed, setRecentlyViewed] = useState([]);

  // Review Form state
  const [ratingInput, setRatingInput] = useState(5);
  const [commentInput, setCommentInput] = useState('');
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewMessage, setReviewMessage] = useState({ text: '', type: '' });

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/products/${id}`);
        const loadedProd = res.data.data;
        setProduct(loadedProd);
        setSelectedImage(loadedProd.images?.[0] || '');
        setRelated(res.data.related || []);

        // Save and track recently viewed
        try {
          const viewed = JSON.parse(localStorage.getItem('nexus_recently_viewed') || '[]');
          const filtered = viewed.filter((p) => p._id !== loadedProd._id);
          const updated = [loadedProd, ...filtered].slice(0, 6);
          localStorage.setItem('nexus_recently_viewed', JSON.stringify(updated));
          setRecentlyViewed(filtered.slice(0, 4));
        } catch (e) {
          // localStorage fallback
        }
      } catch (err) {
        console.error('Failed to load product details', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
    window.scrollTo(0, 0);
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, quantity);
    setAdded(true);
    showToast('Added to Cart! 🛒', `${quantity}x ${product.name} added to your bag`, 'success');
    setTimeout(() => setAdded(false), 1600);
  };

  const handleToggleWishlist = () => {
    if (!product) return;
    toggleWishlist(product);
    if (!inWishlist) {
      showToast('Saved to Wishlist! ❤️', `${product.name} saved for later`, 'success');
    } else {
      showToast('Removed from Wishlist', `${product.name} removed`, 'info');
    }
  };

  const handleCheckPincode = (e) => {
    if (e) e.preventDefault();
    if (!pincode || pincode.length !== 6) {
      showToast('Invalid Pincode', 'Please enter a valid 6-digit Indian PIN code', 'error');
      return;
    }
    const prefix = pincode.slice(0, 2);
    const cities = {
      '11': 'New Delhi / NCR',
      '12': 'Gurugram / Haryana',
      '20': 'Noida / Greater Noida',
      '40': 'Mumbai, Maharashtra',
      '56': 'Bengaluru, Karnataka',
      '50': 'Hyderabad, Telangana',
      '60': 'Chennai, Tamil Nadu',
      '70': 'Kolkata, West Bengal',
      '38': 'Ahmedabad, Gujarat',
      '30': 'Jaipur, Rajasthan',
      '16': 'Chandigarh Tricity'
    };
    const city = cities[prefix] || `Pincode ${pincode} Region`;
    setPincodeResult({
      checked: true,
      city,
      date: 'Thursday, 4 Dec',
      cod: true
    });
    showToast('Pincode Verified! 🚚', `Express delivery available to ${city}`, 'success');
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      setReviewMessage({ text: 'Please sign in to submit a verified product review.', type: 'error' });
      return;
    }
    if (!commentInput.trim()) {
      setReviewMessage({ text: 'Please enter a review comment.', type: 'error' });
      return;
    }

    setReviewSubmitting(true);
    try {
      const res = await api.post(`/products/${product._id}/reviews`, {
        rating: ratingInput,
        comment: commentInput
      });
      setProduct((prev) => ({
        ...prev,
        reviews: res.data.data,
        numReviews: res.data.data.length,
        rating: Number(
          (res.data.data.reduce((acc, r) => acc + r.rating, 0) / res.data.data.length).toFixed(1)
        )
      }));
      setCommentInput('');
      setReviewMessage({ text: 'Thank you! Your review has been published.', type: 'success' });
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to submit review.';
      setReviewMessage({ text: msg, type: 'error' });
    } finally {
      setReviewSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: '80px 20px', textAlign: 'center', color: 'var(--text-muted)' }}>
        Loading product specifications...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container" style={{ padding: '80px 20px', textAlign: 'center' }}>
        <h2>Product Not Found</h2>
        <Link to="/shop" className="btn btn-primary" style={{ marginTop: '20px' }}>
          Back to Catalog
        </Link>
      </div>
    );
  }

  const inWishlist = isInWishlist(product._id);
  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null;

  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px' }}>
      <Link
        to="/shop"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          color: 'var(--text-secondary)',
          fontSize: '0.9rem',
          marginBottom: '28px'
        }}
      >
        <ArrowLeft size={16} /> Back to Catalog
      </Link>

      {/* Main Product Showcase */}
      <div
        className="glass-card"
        style={{
          padding: '40px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
          gap: '48px',
          marginBottom: '50px'
        }}
      >
        {/* Gallery */}
        <div>
          <div
            style={{
              width: '100%',
              height: '420px',
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              background: '#0d131f',
              border: '1px solid var(--border-subtle)',
              marginBottom: '16px'
            }}
          >
            <img
              src={selectedImage}
              alt={product.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          {product.images && product.images.length > 1 && (
            <div style={{ display: 'flex', gap: '12px' }}>
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  style={{
                    width: '74px',
                    height: '74px',
                    borderRadius: 'var(--radius-sm)',
                    overflow: 'hidden',
                    border: selectedImage === img ? '2px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
                    padding: 0,
                    background: '#0d131f',
                    cursor: 'pointer'
                  }}
                >
                  <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Details Info */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.85rem', color: '#a5b4fc', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.08em' }}>
              {product.category}
            </span>
            <span className={`badge ${product.stock > 0 ? 'badge-success' : 'badge-danger'}`}>
              {product.stock > 0 ? `In Stock (${product.stock} units)` : 'Out of Stock'}
            </span>
          </div>

          <h1 style={{ fontSize: '2rem', fontWeight: 800, lineHeight: 1.25, marginBottom: '14px' }}>
            {product.name}
          </h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '20px' }}>
            <Rating value={product.rating} text={`${product.rating} / 5`} size={18} />
            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>•</span>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              {product.numReviews} customer reviews
            </span>
          </div>

          {/* Pricing */}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '16px', marginBottom: '24px' }}>
            <span style={{ fontSize: '2.2rem', fontWeight: 800, color: '#f8fafc' }}>
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {discountPercent && (
              <>
                <span style={{ fontSize: '1.2rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </span>
                <span className="badge badge-primary">Save {discountPercent}%</span>
              </>
            )}
          </div>

          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '28px', fontSize: '1rem' }}>
            {product.description}
          </p>

          {/* Specs Table */}
          {product.specs && product.specs.length > 0 && (
            <div style={{ marginBottom: '28px', background: 'rgba(0,0,0,0.2)', borderRadius: 'var(--radius-sm)', padding: '16px' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '10px' }}>
                Key Technical Specifications
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px' }}>
                {product.specs.map((spec, i) => (
                  <div key={i} style={{ fontSize: '0.85rem' }}>
                    <div style={{ color: 'var(--text-muted)' }}>{spec.key}</div>
                    <div style={{ fontWeight: 600, color: '#f8fafc' }}>{spec.value}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Live Social Urgency Badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 14px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: '8px', marginBottom: '20px', color: '#fca5a5', fontSize: '0.85rem' }}>
            <Flame size={18} color="#ef4444" />
            <span><strong>High Demand:</strong> 24 tech enthusiasts viewing this item right now • Only <strong>{product.stock} units</strong> remaining in fulfillment hub!</span>
          </div>

          {/* Delivery & Pincode Checker */}
          <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', padding: '16px', marginBottom: '24px' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
              <MapPin size={16} color="var(--accent-primary)" /> Check Delivery Estimates & COD Availability
            </div>
            <form onSubmit={handleCheckPincode} style={{ display: 'flex', gap: '8px' }}>
              <input
                type="text"
                maxLength={6}
                placeholder="Enter 6-digit Pincode"
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                className="form-input"
                style={{ maxWidth: '220px', padding: '8px 12px', fontSize: '0.9rem' }}
              />
              <button type="submit" className="btn btn-secondary btn-sm" style={{ padding: '8px 16px' }}>
                Check
              </button>
            </form>
            {pincodeResult.checked && (
              <div style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.85rem', color: '#cbd5e1' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#34d399', fontWeight: 600 }}>
                  <CheckCircle2 size={16} /> Free Express Delivery by {pincodeResult.date} to {pincodeResult.city}
                </div>
                <div style={{ display: 'flex', gap: '16px', color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '2px' }}>
                  <span>✓ Cash on Delivery Eligible</span>
                  <span>✓ Blue Dart Air Courier</span>
                  <span>✓ 7-Day Replacement</span>
                </div>
              </div>
            )}
          </div>

          {/* Actions: Quantity + Add to Cart + Wishlist */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', marginTop: 'auto', paddingTop: '20px', borderTop: '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(255,255,255,0.06)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }}>
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                style={{ padding: '10px 16px', background: 'transparent', color: '#fff', fontSize: '1.2rem', cursor: 'pointer' }}
                disabled={quantity <= 1}
              >
                -
              </button>
              <span style={{ padding: '0 12px', fontWeight: 700, minWidth: '36px', textAlign: 'center' }}>
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                style={{ padding: '10px 16px', background: 'transparent', color: '#fff', fontSize: '1.2rem', cursor: 'pointer' }}
                disabled={quantity >= product.stock}
              >
                +
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              className={`btn btn-lg ${added ? 'btn-success' : 'btn-primary'}`}
              style={{ flex: 1, minWidth: '180px' }}
              disabled={product.stock <= 0}
            >
              {added ? (
                <>
                  <Check size={20} /> Added to Cart!
                </>
              ) : (
                <>
                  <ShoppingBag size={20} /> Add to Cart (₹{(product.price * quantity).toLocaleString('en-IN')})
                </>
              )}
            </button>

            <button
              onClick={handleToggleWishlist}
              className="btn btn-secondary btn-lg"
              title="Add to wishlist"
            >
              <Heart
                size={20}
                fill={inWishlist ? '#ec4899' : 'none'}
                stroke={inWishlist ? '#ec4899' : 'currentColor'}
              />
            </button>

            <button
              onClick={() => addToCompare(product)}
              className="btn btn-secondary btn-lg"
              title={isInCompare(product._id) ? "In Comparison Dock" : "Compare Specs"}
              style={{
                color: isInCompare(product._id) ? 'var(--accent-primary)' : 'currentColor',
                border: isInCompare(product._id) ? '1px solid var(--accent-primary)' : undefined
              }}
            >
              <Scale size={20} />
            </button>
          </div>

          {/* Buyer Trust Guarantees Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', marginTop: '24px', paddingTop: '20px', borderTop: '1px solid var(--border-subtle)', fontSize: '0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
              <Truck size={18} color="#818cf8" />
              <div>
                <div style={{ fontWeight: 700, color: '#f8fafc' }}>Free Express Air Shipping</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Dispatched within 24 Hours</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
              <ShieldCheck size={18} color="#34d399" />
              <div>
                <div style={{ fontWeight: 700, color: '#f8fafc' }}>2-Year Nexus Warranty</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Direct brand replacement</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
              <RotateCcw size={18} color="#f59e0b" />
              <div>
                <div style={{ fontWeight: 700, color: '#f8fafc' }}>7-Day Easy Returns</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Hassle-free doorstep pickup</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
              <Award size={18} color="#ec4899" />
              <div>
                <div style={{ fontWeight: 700, color: '#f8fafc' }}>100% Authentic Hardware</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Factory sealed & tested</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews & Feedback Section */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '36px', marginBottom: '60px' }}>
        {/* Write a Review */}
        <div className="glass-card" style={{ padding: '32px' }}>
          <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '8px' }}>Verified Customer Review</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '20px' }}>
            Share your hardware experience with the student community.
          </p>

          {reviewMessage.text && (
            <div
              className={`badge ${reviewMessage.type === 'success' ? 'badge-success' : 'badge-danger'}`}
              style={{ width: '100%', padding: '10px', marginBottom: '16px', borderRadius: '8px', textTransform: 'none' }}
            >
              {reviewMessage.text}
            </div>
          )}

          <form onSubmit={handleReviewSubmit}>
            <div className="form-group">
              <label className="form-label">Rating</label>
              <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setRatingInput(star)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      color: star <= ratingInput ? '#f59e0b' : '#475569'
                    }}
                  >
                    <Star size={24} fill={star <= ratingInput ? '#f59e0b' : 'none'} />
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Your Review Feedback</label>
              <textarea
                rows="4"
                className="form-textarea"
                placeholder="How was the build quality, battery, or acoustic clarity?..."
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary" disabled={reviewSubmitting}>
              {reviewSubmitting ? 'Publishing...' : 'Submit Review'}
            </button>
          </form>
        </div>

        {/* Existing Reviews List */}
        <div className="glass-card" style={{ padding: '32px' }}>
          <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '20px' }}>
            Reviews ({product.reviews?.length || 0})
          </h3>

          {!product.reviews || product.reviews.length === 0 ? (
            <div style={{ color: 'var(--text-muted)', padding: '20px 0' }}>
              No reviews yet. Be the first to review this product!
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxHeight: '380px', overflowY: 'auto' }}>
              {product.reviews.map((r, i) => (
                <div key={i} style={{ padding: '14px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>{r.name}</span>
                    <Rating value={r.rating} size={13} />
                  </div>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    "{r.comment}"
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section style={{ marginTop: '40px' }}>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '24px' }}>
            Related in {product.category}
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '24px' }}>
            {related.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Recently Viewed Products */}
      {recentlyViewed.length > 0 && (
        <section style={{ marginTop: '50px', paddingTop: '36px', borderTop: '1px solid var(--border-subtle)' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Clock size={20} color="var(--accent-primary)" /> Recently Viewed By You
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '20px' }}>
            {recentlyViewed.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetailPage;

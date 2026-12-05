import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Heart,
  ShoppingBag,
  ShieldCheck,
  Truck,
  RotateCcw,
  Check,
  Star,
  ArrowLeft,
  MapPin,
  Clock,
  Award,
  CheckCircle2,
  Scale,
  PackageCheck
} from 'lucide-react';
import api from '../services/api';
import Rating from '../components/Rating';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { useCompare } from '../context/CompareContext';
import { HARDWARE_FALLBACK_IMAGE } from '../utils/imageFallback';

const getEstimatedDeliveryDate = () => {
  const d = new Date();
  d.setDate(d.getDate() + 2);
  return d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' });
};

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

  const [pincode, setPincode] = useState('110001');
  const [pincodeResult, setPincodeResult] = useState({
    checked: true,
    city: 'New Delhi / NCR',
    date: getEstimatedDeliveryDate(),
    cod: true
  });

  const [recentlyViewed, setRecentlyViewed] = useState([]);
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
        setSelectedImage(loadedProd.images?.[0] || HARDWARE_FALLBACK_IMAGE);
        setRelated(res.data.related || []);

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
    showToast('Added to bag', `${quantity}× ${product.name} added to your shopping bag`, 'success');
    setTimeout(() => setAdded(false), 1600);
  };

  const handleToggleWishlist = () => {
    if (!product) return;
    toggleWishlist(product);
    if (!inWishlist) {
      showToast('Saved to wishlist', `${product.name} saved for later`, 'success');
    } else {
      showToast('Removed from wishlist', `${product.name} removed`, 'info');
    }
  };

  const handleCheckPincode = (e) => {
    if (e) e.preventDefault();
    if (!pincode || pincode.length !== 6) {
      showToast('Invalid PIN code', 'Please enter a valid 6-digit Indian PIN code', 'error');
      return;
    }
    const prefix = pincode.slice(0, 2);
    const cities = {
      '11': 'New Delhi / NCR',
      '12': 'Gurugram, Haryana',
      '20': 'Noida, Uttar Pradesh',
      '40': 'Mumbai, Maharashtra',
      '56': 'Bengaluru, Karnataka',
      '50': 'Hyderabad, Telangana',
      '60': 'Chennai, Tamil Nadu',
      '70': 'Kolkata, West Bengal',
      '38': 'Ahmedabad, Gujarat',
      '30': 'Jaipur, Rajasthan',
      '16': 'Chandigarh Tricity'
    };
    const city = cities[prefix] || `PIN ${pincode} Service Area`;
    setPincodeResult({
      checked: true,
      city,
      date: getEstimatedDeliveryDate(),
      cod: true
    });
    showToast('Delivery available', `Express air shipping confirmed for ${city}`, 'success');
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      setReviewMessage({ text: 'Please sign in to submit a product review.', type: 'error' });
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
      setReviewMessage({ text: 'Your review has been published.', type: 'success' });
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to submit review.';
      setReviewMessage({ text: msg, type: 'error' });
    } finally {
      setReviewSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: '48px 24px' }}>
        <div className="surface-card product-detail-grid" style={{ padding: '32px' }}>
          <div className="skeleton product-gallery-stage" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="skeleton" style={{ height: '18px', width: '40%' }} />
            <div className="skeleton" style={{ height: '38px', width: '80%' }} />
            <div className="skeleton" style={{ height: '24px', width: '35%' }} />
            <div className="skeleton" style={{ height: '120px', width: '100%' }} />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
        <div className="surface-card" style={{ maxWidth: '460px', margin: '0 auto', padding: '48px 28px' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Product Not Found</h2>
          <Link to="/shop" className="btn btn-primary" style={{ marginTop: '20px' }}>
            Back to Catalog
          </Link>
        </div>
      </div>
    );
  }

  const inWishlist = isInWishlist(product._id);
  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null;

  return (
    <div className="container animate-fade-in" style={{ padding: '32px 24px 64px' }}>
      {/* Breadcrumb */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px',
          fontSize: '0.84rem',
          color: 'var(--text-muted)',
          marginBottom: '24px'
        }}
      >
        <Link
          to="/shop"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            color: 'var(--text-primary)',
            fontWeight: 600
          }}
        >
          <ArrowLeft size={15} color="var(--accent-signal)" /> Catalog
        </Link>
        <span>/</span>
        <Link to={`/shop?category=${encodeURIComponent(product.category)}`} style={{ color: 'var(--text-secondary)' }}>
          {product.category}
        </Link>
        <span>/</span>
        <span style={{ color: 'var(--accent-cyan)', fontWeight: 500 }}>{product.name}</span>
      </div>

      {/* Main Showcase */}
      <div
        className="surface-card product-detail-grid"
        style={{
          padding: '28px',
          marginBottom: '40px'
        }}
      >
        {/* Gallery */}
        <div>
          <div
            className="product-gallery-stage studio-vignette"
            style={{
              borderRadius: 'var(--radius-sm)',
              overflow: 'hidden',
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-subtle)',
              marginBottom: '12px'
            }}
          >
            <img
              src={selectedImage || HARDWARE_FALLBACK_IMAGE}
              alt={product.name}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = HARDWARE_FALLBACK_IMAGE;
              }}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          {product.images && product.images.length > 1 && (
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  style={{
                    width: '72px',
                    height: '72px',
                    borderRadius: 'var(--radius-sm)',
                    overflow: 'hidden',
                    border:
                      selectedImage === img
                        ? '2px solid var(--accent-signal)'
                        : '1px solid var(--border-subtle)',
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

        {/* Details Column */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '8px',
              marginBottom: '10px'
            }}
          >
            <span
              className="mono"
              style={{
                fontSize: '0.74rem',
                color: 'var(--accent-cyan)',
                textTransform: 'uppercase',
                letterSpacing: '0.07em',
                fontWeight: 600
              }}
            >
              {product.brand || 'Nexus'} · {product.category}
            </span>
            <span className={`badge ${product.stock > 0 ? 'badge-success' : 'badge-danger'}`}>
              {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
            </span>
          </div>

          <h1
            style={{
              fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)',
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: '-0.025em',
              marginBottom: '12px'
            }}
          >
            {product.name}
          </h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
            <Rating value={product.rating} text={`${product.rating} / 5`} size={16} />
            <span style={{ color: 'var(--border-strong)' }}>|</span>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.86rem' }}>
              {product.numReviews} customer {product.numReviews === 1 ? 'review' : 'reviews'}
            </span>
          </div>

          {/* Pricing */}
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              flexWrap: 'wrap',
              gap: '14px',
              marginBottom: '18px',
              paddingBottom: '18px',
              borderBottom: '1px solid var(--border-subtle)'
            }}
          >
            <span className="mono" style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {discountPercent && (
              <>
                <span
                  className="mono"
                  style={{
                    fontSize: '1.08rem',
                    color: 'var(--text-muted)',
                    textDecoration: 'line-through'
                  }}
                >
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </span>
                <span className="badge badge-signal">Save {discountPercent}%</span>
              </>
            )}
          </div>

          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: '22px', fontSize: '0.96rem' }}>
            {product.description}
          </p>

          {/* Technical Specifications */}
          {product.specs && product.specs.length > 0 && (
            <div
              style={{
                marginBottom: '22px',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)',
                padding: '16px'
              }}
            >
              <div
                className="mono"
                style={{
                  fontSize: '0.7rem',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  color: 'var(--accent-cyan)',
                  letterSpacing: '0.07em',
                  marginBottom: '12px'
                }}
              >
                Technical Specifications
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(165px, 1fr))', gap: '12px' }}>
                {product.specs.map((spec, i) => (
                  <div key={i} style={{ fontSize: '0.84rem' }}>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.74rem' }}>{spec.key}</div>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginTop: '2px' }}>
                      {spec.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Genuine Stock Status Notice */}
          {product.stock > 0 && product.stock <= 5 && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 14px',
                background: 'var(--accent-warning-soft)',
                border: '1px solid rgba(245, 158, 11, 0.35)',
                borderRadius: 'var(--radius-sm)',
                marginBottom: '18px',
                color: '#fbbf24',
                fontSize: '0.84rem',
                fontWeight: 500
              }}
            >
              <PackageCheck size={16} />
              <span>
                Low warehouse stock — only <strong>{product.stock} units</strong> remaining for immediate dispatch.
              </span>
            </div>
          )}

          {/* Pincode Delivery Checker */}
          <div
            style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-sm)',
              padding: '16px',
              marginBottom: '22px'
            }}
          >
            <div
              style={{
                fontSize: '0.84rem',
                fontWeight: 600,
                color: 'var(--text-primary)',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                marginBottom: '10px'
              }}
            >
              <MapPin size={15} color="var(--accent-signal)" /> Estimate Delivery
            </div>
            <form onSubmit={handleCheckPincode} style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <input
                type="text"
                maxLength={6}
                placeholder="Enter 6-digit PIN code"
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                className="form-input mono"
                style={{ maxWidth: '200px', padding: '8px 12px', fontSize: '0.88rem' }}
              />
              <button type="submit" className="btn btn-secondary btn-sm">
                Check
              </button>
            </form>
            {pincodeResult.checked && (
              <div style={{ marginTop: '12px', fontSize: '0.84rem' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: '#34d399',
                    fontWeight: 600
                  }}
                >
                  <CheckCircle2 size={15} /> Estimated delivery by {pincodeResult.date} to {pincodeResult.city}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', color: 'var(--text-muted)', fontSize: '0.78rem', marginTop: '5px' }}>
                  <span>Cash on Delivery available</span>
                  <span>· Blue Dart Air Express</span>
                  <span>· 7-day replacement</span>
                </div>
              </div>
            )}
          </div>

          {/* Quantity & Actions */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px',
              alignItems: 'center',
              marginTop: 'auto',
              paddingTop: '18px',
              borderTop: '1px solid var(--border-subtle)'
            }}
          >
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
                style={{ padding: '10px 14px', color: 'var(--text-primary)', fontSize: '1.1rem' }}
                disabled={quantity <= 1}
              >
                -
              </button>
              <span className="mono" style={{ padding: '0 10px', fontWeight: 700, minWidth: '34px', textAlign: 'center' }}>
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => Math.min(product.stock || 99, q + 1))}
                style={{ padding: '10px 14px', color: 'var(--text-primary)', fontSize: '1.1rem' }}
                disabled={quantity >= product.stock}
              >
                +
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              className={`btn btn-lg ${added ? 'btn-success' : 'btn-primary'}`}
              style={{ flex: 1, minWidth: '190px' }}
              disabled={product.stock <= 0}
            >
              {added ? (
                <>
                  <Check size={18} /> Added to Bag
                </>
              ) : (
                <>
                  <ShoppingBag size={18} /> Add to Bag · ₹{(product.price * quantity).toLocaleString('en-IN')}
                </>
              )}
            </button>

            <button
              onClick={handleToggleWishlist}
              className="btn btn-secondary btn-lg"
              style={{ padding: '13px 16px' }}
              title="Save to wishlist"
              aria-label="Save to wishlist"
            >
              <Heart
                size={18}
                fill={inWishlist ? 'var(--accent-signal)' : 'none'}
                stroke={inWishlist ? 'var(--accent-signal)' : 'currentColor'}
              />
            </button>

            <button
              onClick={() => addToCompare(product)}
              className="btn btn-secondary btn-lg"
              style={{
                padding: '13px 16px',
                borderColor: isInCompare(product._id) ? 'var(--accent-cyan)' : undefined,
                color: isInCompare(product._id) ? 'var(--accent-cyan)' : undefined
              }}
              title={isInCompare(product._id) ? 'In comparison dock' : 'Compare specifications'}
              aria-label="Compare specifications"
            >
              <Scale size={18} />
            </button>
          </div>

          {/* Trust Guarantees */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '10px',
              marginTop: '20px',
              paddingTop: '18px',
              borderTop: '1px solid var(--border-subtle)',
              fontSize: '0.82rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px', background: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)' }}>
              <Truck size={16} color="var(--accent-cyan)" />
              <div>
                <div style={{ fontWeight: 600 }}>24h Air Dispatch</div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Insured Pan-India</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px', background: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)' }}>
              <ShieldCheck size={16} color="#34d399" />
              <div>
                <div style={{ fontWeight: 600 }}>2-Year Warranty</div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Brand replacement</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px', background: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)' }}>
              <RotateCcw size={16} color="var(--accent-signal)" />
              <div>
                <div style={{ fontWeight: 600 }}>7-Day Returns</div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Doorstep pickup</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px', background: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)' }}>
              <Award size={16} color="#fbbf24" />
              <div>
                <div style={{ fontWeight: 600 }}>Factory Sealed</div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Authorized stock</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '28px',
          marginBottom: '56px'
        }}
      >
        {/* Review Form */}
        <div className="surface-card" style={{ padding: '28px' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '6px' }}>Write a Review</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.86rem', marginBottom: '18px' }}>
            Share real-world notes on acoustics, thermals, or ergonomics.
          </p>

          {reviewMessage.text && (
            <div
              className={`badge ${reviewMessage.type === 'success' ? 'badge-success' : 'badge-danger'}`}
              style={{ width: '100%', padding: '10px 12px', marginBottom: '16px', textTransform: 'none' }}
            >
              {reviewMessage.text}
            </div>
          )}

          <form onSubmit={handleReviewSubmit}>
            <div className="form-group">
              <label className="form-label">Rating</label>
              <div style={{ display: 'flex', gap: '6px', marginTop: '4px' }}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setRatingInput(star)}
                    style={{ color: star <= ratingInput ? '#F59E0B' : '#3a4056' }}
                    aria-label={`Rate ${star} stars`}
                  >
                    <Star size={22} fill={star <= ratingInput ? '#F59E0B' : 'none'} />
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Your Review</label>
              <textarea
                rows="4"
                className="form-textarea"
                placeholder="How has it performed in daily use?"
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary" disabled={reviewSubmitting}>
              {reviewSubmitting ? 'Publishing...' : 'Publish Review'}
            </button>
          </form>
        </div>

        {/* Review List */}
        <div className="surface-card" style={{ padding: '28px' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '18px' }}>
            Customer Reviews ({product.reviews?.length || 0})
          </h3>

          {!product.reviews || product.reviews.length === 0 ? (
            <div style={{ color: 'var(--text-muted)', padding: '20px 0', fontSize: '0.9rem' }}>
              No reviews yet. Be the first to review this model.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxHeight: '360px', overflowY: 'auto' }}>
              {product.reviews.map((r, i) => (
                <div
                  key={i}
                  style={{
                    padding: '14px 16px',
                    background: 'var(--bg-secondary)',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-subtle)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{r.name}</span>
                    <Rating value={r.rating} size={13} />
                  </div>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    {r.comment}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section style={{ marginTop: '36px' }}>
          <h2 style={{ fontSize: '1.45rem', fontWeight: 700, marginBottom: '20px', letterSpacing: '-0.02em' }}>
            More in {product.category}
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
            {related.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Recently Viewed */}
      {recentlyViewed.length > 0 && (
        <section style={{ marginTop: '48px', paddingTop: '32px', borderTop: '1px solid var(--border-subtle)' }}>
          <h2
            style={{
              fontSize: '1.3rem',
              fontWeight: 700,
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <Clock size={18} color="var(--accent-cyan)" /> Recently Viewed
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

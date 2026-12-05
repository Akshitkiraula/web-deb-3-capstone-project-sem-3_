import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ArrowRight, ShoppingBag, ShieldCheck, Tag, X, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { HARDWARE_FALLBACK_IMAGE } from '../utils/imageFallback';

const CartPage = () => {
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    clearCart,
    itemsPrice,
    discountAmount,
    discountedItemsPrice,
    taxPrice,
    shippingPrice,
    totalPrice,
    appliedCoupon,
    applyCoupon,
    removeCoupon
  } = useCart();

  const { user } = useAuth();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const [couponInput, setCouponInput] = useState('');
  const [couponMsg, setCouponMsg] = useState({ text: '', type: '' });
  const [couponLoading, setCouponLoading] = useState(false);

  const FREE_SHIPPING_THRESHOLD = 50000;
  const activeSubtotal = discountedItemsPrice ?? itemsPrice;
  const shippingProgress = Math.min(100, Math.round((activeSubtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - activeSubtotal);

  const handleApplyCoupon = async (codeToApply) => {
    const code = codeToApply || couponInput;
    if (!code) return;
    setCouponLoading(true);
    setCouponMsg({ text: '', type: '' });

    const res = await applyCoupon(code);
    setCouponLoading(false);
    if (res.success) {
      setCouponMsg({ text: res.message, type: 'success' });
      showToast('Promo code applied', res.message, 'success');
      setCouponInput('');
    } else {
      setCouponMsg({ text: res.error, type: 'error' });
      showToast('Invalid promo code', res.error, 'error');
    }
  };

  const handleProceedToCheckout = () => {
    if (!user) {
      navigate('/login?redirect=checkout');
    } else {
      navigate('/checkout');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="container animate-fade-in" style={{ padding: '72px 24px', textAlign: 'center' }}>
        <div
          className="surface-card"
          style={{ maxWidth: '480px', margin: '0 auto', padding: '56px 30px' }}
        >
          <div
            style={{
              width: '60px',
              height: '60px',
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
            <ShoppingBag size={26} />
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '8px' }}>
            Your Shopping Bag is Empty
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '26px' }}>
            Browse our catalog of audio hardware, wearables, and workstations to add items.
          </p>
          <Link to="/shop" className="btn btn-primary btn-lg">
            Browse Catalog <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px 64px' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '14px',
          marginBottom: '24px',
          paddingBottom: '20px',
          borderBottom: '1px solid var(--border-subtle)'
        }}
      >
        <div>
          <div className="section-kicker" style={{ marginBottom: '6px' }}>
            Step 1 of 2 · Review Bag
          </div>
          <h1 style={{ fontSize: '1.9rem', fontWeight: 700, letterSpacing: '-0.025em' }}>
            Shopping Bag ({cartItems.length})
          </h1>
        </div>
        <button onClick={clearCart} className="btn btn-danger btn-sm">
          <Trash2 size={14} /> Clear Bag
        </button>
      </div>

      {/* Free Express Air Shipping Progress Bar */}
      <div
        className="surface-card"
        style={{
          padding: '16px 20px',
          marginBottom: '24px',
          background: 'var(--bg-secondary)'
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '10px',
            flexWrap: 'wrap',
            marginBottom: '10px',
            fontSize: '0.86rem'
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
            <Truck size={16} color={shippingPrice === 0 ? '#34d399' : 'var(--accent-cyan)'} />
            {shippingPrice === 0 ? (
              <span style={{ color: '#34d399' }}>Complimentary Blue Dart Express Air Shipping unlocked!</span>
            ) : (
              <span>
                Add <strong className="mono" style={{ color: 'var(--accent-cyan)' }}>₹{remainingForFreeShipping.toLocaleString('en-IN')}</strong> more for free express air shipping
              </span>
            )}
          </span>
          <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
            {shippingProgress}% of ₹50,000
          </span>
        </div>
        <div
          style={{
            width: '100%',
            height: '6px',
            background: 'var(--bg-primary)',
            borderRadius: 'var(--radius-full)',
            overflow: 'hidden',
            border: '1px solid var(--border-subtle)'
          }}
        >
          <div
            style={{
              width: `${shippingProgress}%`,
              height: '100%',
              background: shippingPrice === 0
                ? 'var(--accent-success)'
                : 'linear-gradient(90deg, var(--accent-signal), var(--accent-cyan))',
              transition: 'width 0.35s ease'
            }}
          />
        </div>
      </div>

      <div className="cart-grid">
        {/* Bag Items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {cartItems.map((item) => (
            <div key={item.product} className="surface-card cart-item-card">
              <Link to={`/product/${item.product}`}>
                <div
                  className="cart-item-thumb studio-vignette"
                  style={{
                    borderRadius: 'var(--radius-sm)',
                    overflow: 'hidden',
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-subtle)'
                  }}
                >
                  <img
                    src={item.image || HARDWARE_FALLBACK_IMAGE}
                    alt={item.name}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = HARDWARE_FALLBACK_IMAGE;
                    }}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              </Link>

              <div style={{ minWidth: 0 }}>
                <span
                  className="mono"
                  style={{
                    fontSize: '0.7rem',
                    color: 'var(--accent-cyan)',
                    textTransform: 'uppercase',
                    fontWeight: 600
                  }}
                >
                  {item.category}
                </span>
                <Link to={`/product/${item.product}`}>
                  <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: '4px 0 6px', lineHeight: 1.3 }}>
                    {item.name}
                  </h3>
                </Link>
                <div className="mono" style={{ fontSize: '1.02rem', fontWeight: 700 }}>
                  ₹{item.price.toLocaleString('en-IN')}
                </div>
              </div>

              <div className="cart-item-actions" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '10px' }}>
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
                    onClick={() => updateQuantity(item.product, item.quantity - 1)}
                    style={{ padding: '6px 11px', color: 'var(--text-primary)' }}
                  >
                    -
                  </button>
                  <span className="mono" style={{ padding: '0 8px', fontWeight: 700, fontSize: '0.86rem' }}>
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.product, item.quantity + 1)}
                    style={{ padding: '6px 11px', color: 'var(--text-primary)' }}
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => removeFromCart(item.product)}
                  style={{
                    color: 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.78rem'
                  }}
                  onMouseOver={(e) => (e.currentTarget.style.color = '#f87171')}
                  onMouseOut={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
                >
                  <Trash2 size={13} /> Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="surface-card" style={{ padding: '26px', position: 'sticky', top: '116px' }}>
          <h2
            style={{
              fontSize: '1.15rem',
              fontWeight: 700,
              marginBottom: '18px',
              paddingBottom: '12px',
              borderBottom: '1px solid var(--border-subtle)'
            }}
          >
            Order Summary
          </h2>

          {/* Promo Code */}
          <div style={{ marginBottom: '18px', paddingBottom: '16px', borderBottom: '1px solid var(--border-subtle)' }}>
            <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Tag size={13} color="var(--accent-signal)" /> Promo Code
            </label>

            {appliedCoupon ? (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 12px',
                  background: 'var(--accent-success-soft)',
                  border: '1px solid rgba(16, 185, 129, 0.35)',
                  borderRadius: 'var(--radius-sm)'
                }}
              >
                <div>
                  <div className="mono" style={{ fontWeight: 700, color: '#34d399', fontSize: '0.84rem' }}>
                    {appliedCoupon.code} APPLIED
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    {appliedCoupon.description}
                  </div>
                </div>
                <button
                  onClick={removeCoupon}
                  style={{ color: '#f87171', padding: '2px' }}
                  title="Remove coupon"
                >
                  <X size={15} />
                </button>
              </div>
            ) : (
              <div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    type="text"
                    placeholder="Enter code (e.g. CAPSTONE20)"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    className="form-input mono"
                    style={{ textTransform: 'uppercase', fontSize: '0.86rem' }}
                  />
                  <button
                    onClick={() => handleApplyCoupon()}
                    className="btn btn-secondary btn-sm"
                    disabled={couponLoading}
                  >
                    {couponLoading ? '...' : 'Apply'}
                  </button>
                </div>

                {couponMsg.text && (
                  <div
                    className={`badge ${couponMsg.type === 'success' ? 'badge-success' : 'badge-danger'}`}
                    style={{ marginTop: '8px', width: '100%', padding: '6px 10px', textTransform: 'none' }}
                  >
                    {couponMsg.text}
                  </div>
                )}

                <div style={{ display: 'flex', gap: '6px', marginTop: '10px', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => handleApplyCoupon('CAPSTONE20')}
                    className="pill-tag"
                    style={{
                      background: 'var(--accent-signal-soft)',
                      borderColor: 'rgba(255, 92, 40, 0.35)',
                      color: '#ff8c66'
                    }}
                  >
                    CAPSTONE20 (20% off)
                  </button>
                  <button
                    onClick={() => handleApplyCoupon('NEXUS10')}
                    className="pill-tag"
                  >
                    NEXUS10 (10% off)
                  </button>
                </div>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '18px', fontSize: '0.9rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
              <span>
                Subtotal ({cartItems.reduce((a, c) => a + c.quantity, 0)}{' '}
                {cartItems.reduce((a, c) => a + c.quantity, 0) === 1 ? 'item' : 'items'})
              </span>
              <span className="mono" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                ₹{itemsPrice.toLocaleString('en-IN')}
              </span>
            </div>

            {discountAmount > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#34d399' }}>
                <span>Discount</span>
                <span className="mono" style={{ fontWeight: 700 }}>
                  -₹{discountAmount.toLocaleString('en-IN')}
                </span>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
              <span>GST (18%)</span>
              <span className="mono" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                ₹{taxPrice.toLocaleString('en-IN')}
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
              <span>Express Shipping</span>
              <span
                className="mono"
                style={{
                  fontWeight: 600,
                  color: shippingPrice === 0 ? '#34d399' : 'var(--text-primary)'
                }}
              >
                {shippingPrice === 0 ? 'FREE' : `₹${shippingPrice}`}
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              paddingTop: '14px',
              borderTop: '1px solid var(--border-subtle)',
              marginBottom: '20px'
            }}
          >
            <span style={{ fontSize: '1rem', fontWeight: 700 }}>Total</span>
            <span className="mono" style={{ fontSize: '1.45rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              ₹{totalPrice.toLocaleString('en-IN')}
            </span>
          </div>

          <button
            onClick={handleProceedToCheckout}
            className="btn btn-primary btn-lg"
            style={{ width: '100%', marginBottom: '14px' }}
          >
            Proceed to Checkout <ArrowRight size={17} />
          </button>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              fontSize: '0.78rem',
              color: 'var(--text-muted)'
            }}
          >
            <ShieldCheck size={15} color="#34d399" /> Encrypted Checkout &amp; GST Billing
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;

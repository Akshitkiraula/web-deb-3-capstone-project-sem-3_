import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ArrowRight, ShoppingBag, ShieldCheck, Tag, Check, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';

const CartPage = () => {
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    clearCart,
    itemsPrice,
    discountAmount,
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

  const handleApplyCoupon = async (codeToApply) => {
    const code = codeToApply || couponInput;
    if (!code) return;
    setCouponLoading(true);
    setCouponMsg({ text: '', type: '' });

    const res = await applyCoupon(code);
    setCouponLoading(false);
    if (res.success) {
      setCouponMsg({ text: res.message, type: 'success' });
      showToast('Discount Activated! 🎉', res.message, 'success');
      setCouponInput('');
    } else {
      setCouponMsg({ text: res.error, type: 'error' });
      showToast('Coupon Error', res.error, 'error');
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
      <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
        <div
          className="glass-card"
          style={{ maxWidth: '520px', margin: '0 auto', padding: '60px 30px', borderRadius: 'var(--radius-lg)' }}
        >
          <div
            style={{
              width: '70px',
              height: '70px',
              borderRadius: '50%',
              background: 'rgba(99,102,241,0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 20px',
              color: 'var(--accent-primary)'
            }}
          >
            <ShoppingBag size={32} />
          </div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '10px' }}>Your Cart is Empty</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>
            Explore our curated catalog of elite hardware and upgrade your tech setup.
          </p>
          <Link to="/shop" className="btn btn-primary btn-lg">
            Start Shopping Now <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
          Shopping Bag ({cartItems.length} items)
        </h1>
        <button
          onClick={clearCart}
          className="btn btn-secondary btn-sm"
          style={{ color: '#f87171' }}
        >
          <Trash2 size={14} /> Clear Bag
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px', alignItems: 'flex-start' }}>
        {/* Cart Items List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {cartItems.map((item) => (
            <div
              key={item.product}
              className="glass-card"
              style={{
                padding: '20px',
                display: 'grid',
                gridTemplateColumns: '100px 1fr auto',
                gap: '20px',
                alignItems: 'center'
              }}
            >
              {/* Image */}
              <Link to={`/product/${item.product}`}>
                <div
                  style={{
                    width: '100px',
                    height: '100px',
                    borderRadius: 'var(--radius-sm)',
                    overflow: 'hidden',
                    background: '#0d131f'
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              </Link>

              {/* Title & Price */}
              <div>
                <span style={{ fontSize: '0.75rem', color: '#a5b4fc', textTransform: 'uppercase', fontWeight: 700 }}>
                  {item.category}
                </span>
                <Link to={`/product/${item.product}`}>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 700, margin: '4px 0 8px', lineHeight: 1.3 }}>
                    {item.name}
                  </h4>
                </Link>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#f8fafc' }}>
                  ₹{item.price.toLocaleString('en-IN')}
                </div>
              </div>

              {/* Quantity Controls & Remove */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '12px' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    background: 'rgba(255,255,255,0.06)',
                    borderRadius: '6px',
                    border: '1px solid var(--border-subtle)'
                  }}
                >
                  <button
                    onClick={() => updateQuantity(item.product, item.quantity - 1)}
                    style={{ padding: '6px 12px', background: 'transparent', color: '#fff', cursor: 'pointer' }}
                  >
                    -
                  </button>
                  <span style={{ padding: '0 8px', fontWeight: 700, fontSize: '0.9rem' }}>
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.product, item.quantity + 1)}
                    style={{ padding: '6px 12px', background: 'transparent', color: '#fff', cursor: 'pointer' }}
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => removeFromCart(item.product)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.8rem'
                  }}
                  onMouseOver={(e) => (e.currentTarget.style.color = '#ef4444')}
                  onMouseOut={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
                >
                  <Trash2 size={14} /> Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary Sidebar */}
        <div className="glass-card" style={{ padding: '30px', position: 'sticky', top: '90px' }}>
          <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '20px', paddingBottom: '14px', borderBottom: '1px solid var(--border-subtle)' }}>
            Order Summary
          </h3>

          {/* Coupon Code Section */}
          <div style={{ marginBottom: '20px', paddingBottom: '18px', borderBottom: '1px solid var(--border-subtle)' }}>
            <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Tag size={14} color="var(--accent-primary)" /> Have a Promo Code?
            </label>

            {appliedCoupon ? (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 14px',
                  background: 'rgba(16, 185, 129, 0.12)',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  borderRadius: 'var(--radius-sm)'
                }}
              >
                <div>
                  <div style={{ fontWeight: 800, color: '#34d399', fontSize: '0.9rem' }}>
                    ✓ {appliedCoupon.code} APPLIED
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {appliedCoupon.description}
                  </div>
                </div>
                <button
                  onClick={removeCoupon}
                  style={{ background: 'transparent', border: 'none', color: '#f87171', cursor: 'pointer' }}
                  title="Remove coupon"
                >
                  <X size={16} />
                </button>
              </div>
            ) : (
              <div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    type="text"
                    placeholder="Enter CAPSTONE20"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    className="form-input"
                    style={{ textTransform: 'uppercase' }}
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

                {/* Quick Coupon Suggestions */}
                <div style={{ display: 'flex', gap: '6px', marginTop: '10px', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => handleApplyCoupon('CAPSTONE20')}
                    style={{ fontSize: '0.75rem', padding: '3px 8px', borderRadius: '4px', background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.3)', color: '#a5b4fc', cursor: 'pointer' }}
                  >
                    🏷️ CAPSTONE20 (20% OFF)
                  </button>
                  <button
                    onClick={() => handleApplyCoupon('NEXUS10')}
                    style={{ fontSize: '0.75rem', padding: '3px 8px', borderRadius: '4px', background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.3)', color: '#a5b4fc', cursor: 'pointer' }}
                  >
                    🏷️ NEXUS10 (10% OFF)
                  </button>
                </div>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '20px', fontSize: '0.95rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
              <span>Subtotal ({cartItems.reduce((a, c) => a + c.quantity, 0)} items)</span>
              <span style={{ fontWeight: 600, color: '#f8fafc' }}>₹{itemsPrice.toLocaleString('en-IN')}</span>
            </div>

            {discountAmount > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#34d399' }}>
                <span>Coupon Discount</span>
                <span style={{ fontWeight: 700 }}>-₹{discountAmount.toLocaleString('en-IN')}</span>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
              <span>Estimated GST (18%)</span>
              <span style={{ fontWeight: 600, color: '#f8fafc' }}>₹{taxPrice.toLocaleString('en-IN')}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
              <span>Express Delivery</span>
              <span style={{ fontWeight: 600, color: shippingPrice === 0 ? '#10b981' : '#f8fafc' }}>
                {shippingPrice === 0 ? 'FREE' : `₹${shippingPrice}`}
              </span>
            </div>

            {shippingPrice > 0 && (
              <div style={{ fontSize: '0.8rem', color: '#a5b4fc', background: 'rgba(99,102,241,0.1)', padding: '8px 12px', borderRadius: '6px' }}>
                Add ₹{Math.max(0, 50000 - itemsPrice).toLocaleString('en-IN')} more to unlock FREE Pan-India Shipping!
              </div>
            )}
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              paddingTop: '16px',
              borderTop: '1px solid var(--border-subtle)',
              marginBottom: '24px'
            }}
          >
            <span style={{ fontSize: '1.1rem', fontWeight: 700 }}>Total Amount</span>
            <span style={{ fontSize: '1.6rem', fontWeight: 800, color: '#f8fafc' }}>
              ₹{totalPrice.toLocaleString('en-IN')}
            </span>
          </div>

          <button
            onClick={handleProceedToCheckout}
            className="btn btn-primary btn-lg"
            style={{ width: '100%', marginBottom: '16px' }}
          >
            Proceed to Checkout <ArrowRight size={18} />
          </button>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            <ShieldCheck size={16} color="#10b981" /> 256-Bit SSL Encrypted Sandbox Payment
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;

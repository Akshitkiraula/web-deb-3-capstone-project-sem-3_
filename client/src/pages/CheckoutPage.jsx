import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Truck, ShieldCheck, AlertCircle, QrCode, Check } from 'lucide-react';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { HARDWARE_FALLBACK_IMAGE } from '../utils/imageFallback';

const CheckoutPage = () => {
  const {
    cartItems,
    itemsPrice,
    discountAmount,
    taxPrice,
    shippingPrice,
    totalPrice,
    appliedCoupon,
    clearCart
  } = useCart();

  const { user } = useAuth();
  const navigate = useNavigate();

  const [shippingAddress, setShippingAddress] = useState({
    fullName: user?.name || '',
    street: user?.addresses?.[0]?.street || '42 Cyber City, Phase 2',
    city: user?.addresses?.[0]?.city || 'Gurugram',
    state: user?.addresses?.[0]?.state || 'Haryana',
    postalCode: user?.addresses?.[0]?.postalCode || '122002',
    phone: user?.addresses?.[0]?.phone || '+91 9811223344',
    country: 'India'
  });

  const [paymentMethod, setPaymentMethod] = useState('Mock Payment Sandbox');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setShippingAddress({ ...shippingAddress, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!shippingAddress.fullName || !shippingAddress.street || !shippingAddress.city || !shippingAddress.postalCode) {
      setError('Please complete all required shipping address fields.');
      return;
    }

    if (cartItems.length === 0) {
      setError('Your shopping bag is empty.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const orderData = {
        orderItems: cartItems,
        shippingAddress,
        paymentMethod,
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice,
        paymentResult:
          paymentMethod === 'Mock Payment Sandbox'
            ? {
                id: 'TXN_SANDBOX_' + Math.floor(100000 + Math.random() * 900000),
                status: 'COMPLETED',
                updateTime: new Date().toISOString(),
                emailAddress: user?.email
              }
            : null
      };

      const res = await api.post('/orders', orderData);
      clearCart();
      navigate(`/order-success/${res.data.data._id}`);
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to place order. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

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
          Step 2 of 2
        </div>
        <h1 style={{ fontSize: '1.9rem', fontWeight: 700, letterSpacing: '-0.025em' }}>
          Checkout &amp; Dispatch
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '4px' }}>
          Confirm your delivery address and select a payment method.
        </p>
      </div>

      {error && (
        <div
          className="badge badge-danger"
          style={{
            width: '100%',
            padding: '12px 16px',
            marginBottom: '24px',
            textTransform: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <AlertCircle size={17} /> {error}
        </div>
      )}

      <form onSubmit={handlePlaceOrder} className="checkout-grid">
        {/* Left: Shipping + Payment */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="surface-card" style={{ padding: '26px' }}>
            <h2
              style={{
                fontSize: '1.12rem',
                fontWeight: 700,
                marginBottom: '18px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <Truck size={18} color="var(--accent-cyan)" /> 1. Shipping Details
            </h2>

            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input
                type="text"
                name="fullName"
                required
                value={shippingAddress.fullName}
                onChange={handleChange}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Street Address *</label>
              <input
                type="text"
                name="street"
                required
                placeholder="Flat / House No., Landmark, Area"
                value={shippingAddress.street}
                onChange={handleChange}
                className="form-input"
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '14px' }}>
              <div className="form-group">
                <label className="form-label">City *</label>
                <input
                  type="text"
                  name="city"
                  required
                  value={shippingAddress.city}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">State *</label>
                <input
                  type="text"
                  name="state"
                  required
                  value={shippingAddress.state}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '14px' }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">PIN / Postal Code *</label>
                <input
                  type="text"
                  name="postalCode"
                  required
                  value={shippingAddress.postalCode}
                  onChange={handleChange}
                  className="form-input mono"
                />
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Contact Phone *</label>
                <input
                  type="text"
                  name="phone"
                  required
                  value={shippingAddress.phone}
                  onChange={handleChange}
                  className="form-input mono"
                />
              </div>
            </div>
          </div>

          <div className="surface-card" style={{ padding: '26px' }}>
            <h2
              style={{
                fontSize: '1.12rem',
                fontWeight: 700,
                marginBottom: '18px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <CreditCard size={18} color="var(--accent-signal)" /> 2. Payment Method
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                  padding: '16px',
                  borderRadius: 'var(--radius-sm)',
                  background: paymentMethod === 'Mock Payment Sandbox' ? 'var(--accent-signal-soft)' : 'var(--bg-secondary)',
                  border:
                    paymentMethod === 'Mock Payment Sandbox'
                      ? '1.5px solid var(--accent-signal)'
                      : '1px solid var(--border-subtle)',
                  cursor: 'pointer'
                }}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="Mock Payment Sandbox"
                  checked={paymentMethod === 'Mock Payment Sandbox'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  style={{ marginTop: '4px', accentColor: 'var(--accent-signal)' }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.94rem', display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    UPI / Instant Online Checkout
                    <span className="badge badge-success" style={{ fontSize: '0.64rem' }}>
                      Instant Verification
                    </span>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    Simulated instant gateway for UPI, Netbanking, and card verification.
                  </div>

                  {paymentMethod === 'Mock Payment Sandbox' && (
                    <div
                      style={{
                        marginTop: '14px',
                        padding: '14px',
                        background: 'var(--bg-primary)',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--border-strong)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '14px',
                        flexWrap: 'wrap'
                      }}
                    >
                      <div
                        style={{
                          width: '68px',
                          height: '68px',
                          background: '#ffffff',
                          padding: '5px',
                          borderRadius: 'var(--radius-xs)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }}
                      >
                        <QrCode size={54} color="#090A0E" />
                      </div>
                      <div>
                        <div style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                          Scan with any UPI app
                        </div>
                        <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                          VPA: <span className="mono" style={{ color: 'var(--accent-cyan)' }}>nexusmart@okhdfcbank</span>
                        </div>
                        <div
                          style={{
                            fontSize: '0.75rem',
                            color: '#34d399',
                            marginTop: '4px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            fontWeight: 500
                          }}
                        >
                          <Check size={12} /> Auto-verified on order placement
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </label>

              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '16px',
                  borderRadius: 'var(--radius-sm)',
                  background: paymentMethod === 'COD' ? 'var(--accent-signal-soft)' : 'var(--bg-secondary)',
                  border:
                    paymentMethod === 'COD'
                      ? '1.5px solid var(--accent-signal)'
                      : '1px solid var(--border-subtle)',
                  cursor: 'pointer'
                }}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="COD"
                  checked={paymentMethod === 'COD'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  style={{ accentColor: 'var(--accent-signal)' }}
                />
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.94rem' }}>
                    Cash / UPI on Delivery
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Pay at your doorstep after inspecting the sealed package.
                  </div>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Right: Order Review */}
        <div className="surface-card" style={{ padding: '26px', position: 'sticky', top: '116px' }}>
          <h2
            style={{
              fontSize: '1.12rem',
              fontWeight: 700,
              marginBottom: '18px',
              paddingBottom: '12px',
              borderBottom: '1px solid var(--border-subtle)'
            }}
          >
            In Your Bag ({cartItems.length})
          </h2>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              maxHeight: '220px',
              overflowY: 'auto',
              marginBottom: '18px'
            }}
          >
            {cartItems.map((item) => (
              <div key={item.product} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img
                  src={item.image || HARDWARE_FALLBACK_IMAGE}
                  alt={item.name}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = HARDWARE_FALLBACK_IMAGE;
                  }}
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: 'var(--radius-xs)',
                    objectFit: 'cover',
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-subtle)'
                  }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: '0.86rem',
                      fontWeight: 600,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}
                  >
                    {item.name}
                  </div>
                  <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                    Qty {item.quantity} × ₹{item.price.toLocaleString('en-IN')}
                  </div>
                </div>
                <div className="mono" style={{ fontWeight: 700, fontSize: '0.88rem' }}>
                  ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                </div>
              </div>
            ))}
          </div>

          {appliedCoupon && (
            <div
              style={{
                marginBottom: '14px',
                padding: '10px 12px',
                background: 'var(--accent-success-soft)',
                border: '1px solid rgba(16, 185, 129, 0.35)',
                borderRadius: 'var(--radius-sm)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontSize: '0.82rem'
              }}
            >
              <div>
                <span className="mono" style={{ fontWeight: 700, color: '#34d399' }}>
                  {appliedCoupon.code}
                </span>
                <span style={{ color: 'var(--text-secondary)', marginLeft: '6px' }}>
                  ({appliedCoupon.description})
                </span>
              </div>
              <span className="mono" style={{ fontWeight: 700, color: '#34d399' }}>
                -₹{discountAmount.toLocaleString('en-IN')}
              </span>
            </div>
          )}

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              paddingTop: '14px',
              borderTop: '1px solid var(--border-subtle)',
              marginBottom: '18px',
              fontSize: '0.88rem'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
              <span>Items Subtotal</span>
              <span className="mono">₹{itemsPrice.toLocaleString('en-IN')}</span>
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
              <span className="mono">₹{taxPrice.toLocaleString('en-IN')}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
              <span>Shipping</span>
              <span
                className="mono"
                style={{
                  color: shippingPrice === 0 ? '#34d399' : 'inherit',
                  fontWeight: 600
                }}
              >
                {shippingPrice === 0 ? 'FREE' : `₹${shippingPrice}`}
              </span>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '1.18rem',
                fontWeight: 700,
                paddingTop: '12px',
                borderTop: '1px solid var(--border-subtle)'
              }}
            >
              <span>Total Payable</span>
              <span className="mono">₹{totalPrice.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-lg"
            style={{ width: '100%', marginBottom: '14px' }}
            disabled={loading}
          >
            {loading ? 'Processing Order...' : `Place Order · ₹${totalPrice.toLocaleString('en-IN')}`}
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
            <ShieldCheck size={15} color="#34d399" /> 256-Bit SSL Encrypted Checkout
          </div>
        </div>
      </form>
    </div>
  );
};

export default CheckoutPage;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Truck, CheckCircle2, ShieldCheck, AlertCircle, QrCode, Tag, Check, Sparkles } from 'lucide-react';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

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
  const [showQR, setShowQR] = useState(true);

  const handleChange = (e) => {
    setShippingAddress({ ...shippingAddress, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!shippingAddress.fullName || !shippingAddress.street || !shippingAddress.city || !shippingAddress.postalCode) {
      setError('Please fill in all required shipping address fields.');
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
        paymentResult: paymentMethod === 'Mock Payment Sandbox' ? {
          id: 'TXN_SANDBOX_' + Math.floor(100000 + Math.random() * 900000),
          status: 'COMPLETED',
          updateTime: new Date().toISOString(),
          emailAddress: user?.email
        } : null
      };

      const res = await api.post('/orders', orderData);
      clearCart();
      navigate(`/order-success/${res.data.data._id}`);
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to place order. Try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '8px' }}>
          Secure Checkout
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Review your delivery coordinates and complete simulated test payment.
        </p>
      </div>

      {error && (
        <div
          className="badge badge-danger"
          style={{ width: '100%', padding: '12px 16px', marginBottom: '24px', borderRadius: '8px', textTransform: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <AlertCircle size={18} /> {error}
        </div>
      )}

      <form onSubmit={handlePlaceOrder} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px', alignItems: 'flex-start' }}>
        {/* Left Column: Delivery Address & Payment Method */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Address Form */}
          <div className="glass-card" style={{ padding: '30px' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Truck size={20} color="var(--accent-primary)" /> 1. Shipping Address
            </h3>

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

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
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

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="form-group">
                <label className="form-label">PIN / Postal Code *</label>
                <input
                  type="text"
                  name="postalCode"
                  required
                  value={shippingAddress.postalCode}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Contact Phone *</label>
                <input
                  type="text"
                  name="phone"
                  required
                  value={shippingAddress.phone}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="glass-card" style={{ padding: '30px' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CreditCard size={20} color="var(--accent-secondary)" /> 2. Payment Method
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '14px',
                  padding: '16px',
                  borderRadius: 'var(--radius-sm)',
                  background: paymentMethod === 'Mock Payment Sandbox' ? 'rgba(99,102,241,0.15)' : 'rgba(255,255,255,0.03)',
                  border: paymentMethod === 'Mock Payment Sandbox' ? '1px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
                  cursor: 'pointer'
                }}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="Mock Payment Sandbox"
                  checked={paymentMethod === 'Mock Payment Sandbox'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  style={{ marginTop: '4px' }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    Mock Payment Sandbox (Instant UPI / Netbanking Simulator)
                    <span className="badge badge-success" style={{ fontSize: '0.65rem' }}>RECOMMENDED</span>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                    Safe simulation matching Razorpay / Stripe gateway without using real bank cards.
                  </div>

                  {/* Simulated UPI QR Box */}
                  {paymentMethod === 'Mock Payment Sandbox' && (
                    <div
                      style={{
                        marginTop: '14px',
                        padding: '16px',
                        background: 'rgba(10, 13, 20, 0.8)',
                        borderRadius: '10px',
                        border: '1px solid rgba(99, 102, 241, 0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '16px'
                      }}
                    >
                      <div
                        style={{
                          width: '74px',
                          height: '74px',
                          background: '#fff',
                          padding: '6px',
                          borderRadius: '8px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <QrCode size={60} color="#000" />
                      </div>
                      <div>
                        <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#f8fafc' }}>
                          Scan with any UPI App (Demo Sandbox)
                        </div>
                        <div style={{ fontSize: '0.75rem', color: '#a5b4fc', marginTop: '2px' }}>
                          UPI ID: <span style={{ fontFamily: 'monospace' }}>nexusmart@okhdfcbank</span>
                        </div>
                        <div style={{ fontSize: '0.75rem', color: '#34d399', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Check size={12} /> Auto-Verification Simulated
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
                  gap: '14px',
                  padding: '16px',
                  borderRadius: 'var(--radius-sm)',
                  background: paymentMethod === 'COD' ? 'rgba(99,102,241,0.15)' : 'rgba(255,255,255,0.03)',
                  border: paymentMethod === 'COD' ? '1px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
                  cursor: 'pointer'
                }}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="COD"
                  checked={paymentMethod === 'COD'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                    Cash on Delivery (Pay at Doorstep)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Pay via cash or UPI upon delivery inspection.
                  </div>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Right Column: Order Review & Final Submission */}
        <div className="glass-card" style={{ padding: '30px', position: 'sticky', top: '90px' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '20px', paddingBottom: '14px', borderBottom: '1px solid var(--border-subtle)' }}>
            Order Items ({cartItems.length})
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '200px', overflowY: 'auto', marginBottom: '20px' }}>
            {cartItems.map((item) => (
              <div key={item.product} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img src={item.image} alt="" style={{ width: '48px', height: '48px', borderRadius: '6px', objectFit: 'cover' }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '0.88rem', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {item.name}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    Qty: {item.quantity} × ₹{item.price.toLocaleString('en-IN')}
                  </div>
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                  ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                </div>
              </div>
            ))}
          </div>

          {appliedCoupon && (
            <div style={{ marginBottom: '16px', padding: '10px 14px', background: 'rgba(16, 185, 129, 0.12)', border: '1px solid rgba(16, 185, 129, 0.3)', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
              <div>
                <span style={{ fontWeight: 800, color: '#34d399' }}>🏷️ {appliedCoupon.code}</span>
                <span style={{ color: 'var(--text-muted)', marginLeft: '6px' }}>({appliedCoupon.description})</span>
              </div>
              <span style={{ fontWeight: 700, color: '#34d399' }}>-₹{discountAmount.toLocaleString('en-IN')}</span>
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingTop: '16px', borderTop: '1px solid var(--border-subtle)', marginBottom: '20px', fontSize: '0.9rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
              <span>Items Subtotal</span>
              <span>₹{itemsPrice.toLocaleString('en-IN')}</span>
            </div>

            {discountAmount > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#34d399' }}>
                <span>Coupon Applied</span>
                <span style={{ fontWeight: 700 }}>-₹{discountAmount.toLocaleString('en-IN')}</span>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
              <span>GST Tax (18%)</span>
              <span>₹{taxPrice.toLocaleString('en-IN')}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
              <span>Shipping</span>
              <span style={{ color: shippingPrice === 0 ? '#10b981' : 'inherit', fontWeight: 600 }}>
                {shippingPrice === 0 ? 'FREE' : `₹${shippingPrice}`}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: 800, color: '#f8fafc', paddingTop: '12px', borderTop: '1px solid var(--border-subtle)' }}>
              <span>Grand Total</span>
              <span>₹{totalPrice.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-lg"
            style={{ width: '100%', marginBottom: '16px' }}
            disabled={loading}
          >
            {loading ? 'Processing Order...' : `Confirm & Place Order (₹${totalPrice.toLocaleString('en-IN')})`}
          </button>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            <ShieldCheck size={16} color="#10b981" /> 100% Academic Sandbox Guarantee
          </div>
        </div>
      </form>
    </div>
  );
};

export default CheckoutPage;

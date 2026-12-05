import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  CheckCircle,
  ArrowRight,
  Clock,
  Printer,
  Truck,
  Copy,
  KeyRound,
  Check
} from 'lucide-react';
import api from '../services/api';
import InvoiceModal from '../components/InvoiceModal';
import { HARDWARE_FALLBACK_IMAGE } from '../utils/imageFallback';

const OrderConfirmationPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [copiedAWB, setCopiedAWB] = useState(false);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await api.get(`/orders/${id}`);
        setOrder(res.data.data);
      } catch (err) {
        console.error('Failed to load order', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  if (loading) {
    return (
      <div className="container" style={{ padding: '80px 24px', textAlign: 'center', color: 'var(--text-muted)' }}>
        Retrieving order details...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
        <div className="surface-card" style={{ maxWidth: '460px', margin: '0 auto', padding: '48px 28px' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Order Not Found</h2>
          <Link to="/shop" className="btn btn-primary" style={{ marginTop: '20px' }}>
            Back to Store
          </Link>
        </div>
      </div>
    );
  }

  const statusSteps = ['Placed', 'Confirmed', 'Shipped', 'Delivered'];
  const currentStepIdx = statusSteps.indexOf(order.orderStatus);
  const awbCode = `BLR-${(order._id || '892144').slice(-6).toUpperCase()}-IN`;

  return (
    <div className="container animate-fade-in" style={{ padding: '44px 24px 64px', maxWidth: '880px' }}>
      {/* Confirmation Banner */}
      <div
        className="surface-card"
        style={{
          padding: '36px 28px',
          textAlign: 'center',
          marginBottom: '24px',
          borderTop: '3px solid var(--accent-success)'
        }}
      >
        <div
          style={{
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            background: 'var(--accent-success-soft)',
            border: '1px solid rgba(16, 185, 129, 0.35)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 14px',
            color: '#34d399'
          }}
        >
          <CheckCircle size={28} />
        </div>
        <div className="badge badge-success" style={{ marginBottom: '10px' }}>
          Order Confirmed
        </div>
        <h1 style={{ fontSize: '1.85rem', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '6px' }}>
          Thank you for your order
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
          We have received your order and queued it for warehouse dispatch.
        </p>
        <div className="mono" style={{ fontSize: '1.08rem', fontWeight: 700, marginTop: '10px', color: 'var(--accent-cyan)' }}>
          {order.orderNumber}
        </div>
      </div>

      {/* Fulfillment Stepper */}
      <div className="surface-card" style={{ padding: '26px', marginBottom: '24px' }}>
        <h2
          style={{
            fontSize: '1.05rem',
            fontWeight: 700,
            marginBottom: '22px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <Clock size={17} color="var(--accent-cyan)" /> Fulfillment Progress
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
          {statusSteps.map((step, idx) => {
            const isCompleted = idx <= currentStepIdx;
            const isCurrent = idx === currentStepIdx;
            return (
              <div key={step} style={{ textAlign: 'center' }}>
                <div
                  className="mono"
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '50%',
                    background: isCompleted ? 'var(--accent-success)' : 'var(--bg-secondary)',
                    color: isCompleted ? '#fff' : 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 8px',
                    fontWeight: 700,
                    fontSize: '0.84rem',
                    border: isCurrent ? '2px solid var(--accent-cyan)' : '1px solid var(--border-subtle)',
                    boxShadow: isCurrent ? '0 0 12px rgba(34, 211, 238, 0.35)' : 'none'
                  }}
                >
                  {isCompleted ? <Check size={15} /> : idx + 1}
                </div>
                <div
                  style={{
                    fontSize: '0.82rem',
                    fontWeight: isCompleted ? 600 : 400,
                    color: isCompleted ? 'var(--text-primary)' : 'var(--text-muted)'
                  }}
                >
                  {step}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Courier Tracking Card */}
      <div className="surface-card" style={{ padding: '26px', marginBottom: '24px' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px',
            marginBottom: '20px',
            paddingBottom: '16px',
            borderBottom: '1px solid var(--border-subtle)'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <span className="badge badge-cyan" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <Truck size={12} /> Blue Dart Air Express
              </span>
              <span style={{ fontSize: '0.78rem', color: '#34d399', fontWeight: 600 }}>
                Manifest Active
              </span>
            </div>
            <div style={{ fontSize: '1.08rem', fontWeight: 700, marginTop: '6px' }}>
              Air Waybill Tracking
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ textAlign: 'right' }}>
              <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                AWB Number
              </div>
              <div className="mono" style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                {awbCode}
              </div>
            </div>
            <button
              onClick={() => {
                navigator.clipboard.writeText(awbCode);
                setCopiedAWB(true);
                setTimeout(() => setCopiedAWB(false), 2000);
              }}
              className="btn btn-secondary btn-sm"
              title="Copy AWB"
            >
              {copiedAWB ? <Check size={14} color="#34d399" /> : <Copy size={14} />}
            </button>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '14px',
            marginBottom: '22px',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-sm)',
            padding: '16px'
          }}
        >
          <div>
            <div
              className="mono"
              style={{
                fontSize: '0.72rem',
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}
            >
              <KeyRound size={13} color="var(--accent-signal)" /> Delivery OTP
            </div>
            <div className="mono" style={{ fontSize: '1.35rem', fontWeight: 700, letterSpacing: '0.14em', marginTop: '4px', color: 'var(--accent-signal)' }}>
              7492
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Share with the courier at doorstep handover.
            </div>
          </div>

          <div>
            <div
              className="mono"
              style={{
                fontSize: '0.72rem',
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}
            >
              <Clock size={13} color="#34d399" /> Delivery Window
            </div>
            <div style={{ fontSize: '1.05rem', fontWeight: 600, marginTop: '4px' }}>
              2–3 Business Days
            </div>
            <div style={{ fontSize: '0.75rem', color: '#34d399', fontWeight: 500 }}>
              Insured Express Air Courier
            </div>
          </div>
        </div>

        {/* Shipment Checkpoints */}
        <div>
          <div className="mono" style={{ fontSize: '0.72rem', fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '12px' }}>
            Shipment Log
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingLeft: '4px' }}>
            {[
              {
                done: true,
                title: 'Order packed and sealed at Bengaluru Fulfillment Studio',
                sub: 'Electronic City Phase I · Tamper-evident hardware seal'
              },
              {
                done: currentStepIdx >= 1,
                title: 'Manifest confirmed with Blue Dart Aviation',
                sub: 'Kempegowda International Airport Cargo Terminal'
              },
              {
                done: currentStepIdx >= 2,
                title: 'In transit to destination regional hub',
                sub: 'Priority air freight linehaul'
              },
              {
                done: currentStepIdx >= 3,
                title: 'Out for doorstep delivery',
                sub: 'Assigned to local field executive'
              }
            ].map((cp, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <div
                  style={{
                    width: '9px',
                    height: '9px',
                    borderRadius: '50%',
                    background: cp.done ? 'var(--accent-success)' : 'var(--border-strong)',
                    marginTop: '6px',
                    flexShrink: 0
                  }}
                />
                <div>
                  <div style={{ fontSize: '0.86rem', fontWeight: 600, color: cp.done ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                    {cp.title}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{cp.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Order Items & Address */}
      <div className="surface-card" style={{ padding: '26px', marginBottom: '28px' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '18px',
            paddingBottom: '12px',
            borderBottom: '1px solid var(--border-subtle)'
          }}
        >
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Items &amp; Billing Summary</h2>
          <button onClick={() => setShowInvoiceModal(true)} className="btn btn-secondary btn-sm">
            <Printer size={14} /> Tax Invoice (GST)
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '22px' }}>
          {order.orderItems?.map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <img
                src={item.image || HARDWARE_FALLBACK_IMAGE}
                alt={item.name}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = HARDWARE_FALLBACK_IMAGE;
                }}
                style={{ width: '50px', height: '50px', borderRadius: 'var(--radius-xs)', objectFit: 'cover', background: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)' }}
              />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{item.name}</div>
                <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  Qty {item.quantity} × ₹{item.price.toLocaleString('en-IN')}
                </div>
              </div>
              <div className="mono" style={{ fontWeight: 700 }}>
                ₹{(item.price * item.quantity).toLocaleString('en-IN')}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '20px',
            paddingTop: '18px',
            borderTop: '1px solid var(--border-subtle)'
          }}
        >
          <div>
            <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>
              Shipping Address
            </div>
            <div style={{ fontWeight: 600, fontSize: '0.94rem' }}>{order.shippingAddress?.fullName}</div>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
              {order.shippingAddress?.street}, {order.shippingAddress?.city}, {order.shippingAddress?.state} -{' '}
              {order.shippingAddress?.postalCode}
            </div>
            <div className="mono" style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '3px' }}>
              {order.shippingAddress?.phone}
            </div>
          </div>

          <div>
            <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>
              Payment Details
            </div>
            <div style={{ fontWeight: 600, fontSize: '0.94rem' }}>{order.paymentMethod}</div>
            <div
              style={{
                fontSize: '0.82rem',
                color: order.isPaid ? '#34d399' : '#fbbf24',
                fontWeight: 600,
                marginTop: '3px'
              }}
            >
              {order.isPaid ? 'Status: Paid' : 'Status: Pay on Delivery'}
            </div>
            <div className="mono" style={{ fontSize: '1.08rem', fontWeight: 700, marginTop: '6px' }}>
              Total: ₹{order.totalPrice?.toLocaleString('en-IN')}
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
        <button onClick={() => setShowInvoiceModal(true)} className="btn btn-secondary">
          <Printer size={15} /> View Tax Invoice
        </button>
        <Link to="/profile" className="btn btn-secondary">
          My Orders
        </Link>
        <Link to="/shop" className="btn btn-primary">
          Continue Shopping <ArrowRight size={15} />
        </Link>
      </div>

      {showInvoiceModal && (
        <InvoiceModal order={order} onClose={() => setShowInvoiceModal(false)} />
      )}
    </div>
  );
};

export default OrderConfirmationPage;

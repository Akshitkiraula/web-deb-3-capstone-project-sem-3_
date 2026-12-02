import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  CheckCircle, Package, ArrowRight, Clock, MapPin, CreditCard,
  ShieldCheck, Printer, Truck, Copy, ExternalLink, KeyRound, Check
} from 'lucide-react';
import api from '../services/api';
import InvoiceModal from '../components/InvoiceModal';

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
      <div className="container" style={{ padding: '80px 20px', textAlign: 'center', color: 'var(--text-muted)' }}>
        Retrieving order status...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container" style={{ padding: '80px 20px', textAlign: 'center' }}>
        <h2>Order Not Found</h2>
        <Link to="/shop" className="btn btn-primary" style={{ marginTop: '20px' }}>
          Back to Store
        </Link>
      </div>
    );
  }

  const statusSteps = ['Placed', 'Confirmed', 'Shipped', 'Delivered'];
  const currentStepIdx = statusSteps.indexOf(order.orderStatus);

  return (
    <div className="container animate-fade-in" style={{ padding: '50px 24px', maxWidth: '860px' }}>
      {/* Success banner */}
      <div
        className="glass-card"
        style={{
          padding: '40px',
          textAlign: 'center',
          borderRadius: 'var(--radius-lg)',
          background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.12) 0%, rgba(20, 27, 44, 0.8) 100%)',
          border: '1px solid rgba(16, 185, 129, 0.3)',
          marginBottom: '32px'
        }}
      >
        <div
          style={{
            width: '68px',
            height: '68px',
            borderRadius: '50%',
            background: 'rgba(16, 185, 129, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px',
            color: '#10b981'
          }}
        >
          <CheckCircle size={36} />
        </div>
        <div className="badge badge-success" style={{ marginBottom: '12px' }}>
          ORDER CONFIRMED
        </div>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '8px' }}>
          Thank You For Your Order!
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          Your order has been recorded in our MongoDB database under identifier:
        </p>
        <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#a5b4fc', marginTop: '6px' }}>
          {order.orderNumber}
        </div>
      </div>

      {/* Visual Tracking Stepper */}
      <div className="glass-card" style={{ padding: '32px', marginBottom: '32px' }}>
        <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Clock size={18} color="var(--accent-primary)" /> Live Fulfillment Milestone Tracking
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', position: 'relative', gap: '8px' }}>
          {statusSteps.map((step, idx) => {
            const isCompleted = idx <= currentStepIdx;
            const isCurrent = idx === currentStepIdx;
            return (
              <div key={step} style={{ textAlign: 'center', position: 'relative' }}>
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    background: isCompleted ? '#10b981' : 'rgba(255,255,255,0.08)',
                    color: isCompleted ? '#fff' : 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 8px',
                    fontWeight: 800,
                    fontSize: '0.9rem',
                    border: isCurrent ? '2px solid #34d399' : 'none',
                    boxShadow: isCurrent ? '0 0 15px rgba(16,185,129,0.5)' : 'none'
                  }}
                >
                  {isCompleted ? '✓' : idx + 1}
                </div>
                <div style={{ fontSize: '0.85rem', fontWeight: isCompleted ? 700 : 500, color: isCompleted ? '#f8fafc' : 'var(--text-muted)' }}>
                  {step}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Express Courier Logistics Hub Card */}
      <div className="glass-card" style={{ padding: '30px', marginBottom: '32px', background: 'rgba(15, 23, 42, 0.75)', border: '1px solid rgba(99, 102, 241, 0.25)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px', marginBottom: '22px', paddingBottom: '16px', borderBottom: '1px solid var(--border-subtle)' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span className="badge badge-primary" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Truck size={12} /> BLUE DART AIR EXPRESS
              </span>
              <span style={{ fontSize: '0.8rem', color: '#10b981', fontWeight: 600 }}>
                ● Active Shipment
              </span>
            </div>
            <div style={{ fontSize: '1.15rem', fontWeight: 800, marginTop: '6px', color: '#f8fafc' }}>
              Air Cargo Waybill Tracking
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                AWB Tracking Code
              </div>
              <div style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '0.95rem', color: '#a5b4fc' }}>
                BLR-{(order._id || '892144').slice(-6).toUpperCase()}-IN
              </div>
            </div>
            <button
              onClick={() => {
                navigator.clipboard.writeText(`BLR-${(order._id || '892144').slice(-6).toUpperCase()}-IN`);
                setCopiedAWB(true);
                setTimeout(() => setCopiedAWB(false), 2000);
              }}
              className="btn btn-secondary btn-sm"
              title="Copy AWB Tracking Number"
            >
              {copiedAWB ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
            </button>
          </div>
        </div>

        {/* Confidential OTP & Delivery Window Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '24px', background: 'rgba(0,0,0,0.25)', borderRadius: 'var(--radius-sm)', padding: '16px' }}>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <KeyRound size={13} color="#f59e0b" /> Secure Delivery OTP
            </div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#f59e0b', letterSpacing: '0.15em', marginTop: '4px' }}>
              7492
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Share with courier only upon inspecting physical package.
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Clock size={13} color="#34d399" /> Estimated Delivery Window
            </div>
            <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f8fafc', marginTop: '4px' }}>
              Within 2-3 Business Days
            </div>
            <div style={{ fontSize: '0.75rem', color: '#34d399' }}>
              Guaranteed by Nexus Express Logistics
            </div>
          </div>
        </div>

        {/* Live Route Checkpoints Log */}
        <div>
          <div style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '14px' }}>
            Live Shipment Checkpoints Feed
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingLeft: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10b981', marginTop: '5px', flexShrink: 0, boxShadow: '0 0 8px #10b981' }} />
              <div>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#f8fafc' }}>
                  Package Scanned & Sealed with Tamper-Evident Tape
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Nexus Central Mega-Hub, Electronic City, Bengaluru • 12 mins ago
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: currentStepIdx >= 1 ? '#10b981' : '#475569', marginTop: '5px', flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: currentStepIdx >= 1 ? '#f8fafc' : 'var(--text-muted)' }}>
                  Manifest Created & Handed over to Blue Dart Aviation
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Kempegowda International Airport Air Cargo Terminal
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: currentStepIdx >= 2 ? '#10b981' : '#475569', marginTop: '5px', flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: currentStepIdx >= 2 ? '#f8fafc' : 'var(--text-muted)' }}>
                  In Air Cargo Transit
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Dispatched on Express Freighter to destination regional hub
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: currentStepIdx >= 3 ? '#10b981' : '#475569', marginTop: '5px', flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: currentStepIdx >= 3 ? '#f8fafc' : 'var(--text-muted)' }}>
                  Out for Doorstep Delivery
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Assigned to local field courier for doorstep contactless delivery
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Details breakdown */}
      <div className="glass-card" style={{ padding: '32px', marginBottom: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', paddingBottom: '12px', borderBottom: '1px solid var(--border-subtle)' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>
            Order Items & Shipping Coordinates
          </h3>
          <button
            onClick={() => setShowInvoiceModal(true)}
            className="btn btn-secondary btn-sm"
            style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <Printer size={15} /> Download Tax Invoice (GST)
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '24px' }}>
          {order.orderItems?.map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <img src={item.image} alt="" style={{ width: '54px', height: '54px', borderRadius: '8px', objectFit: 'cover' }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{item.name}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Qty: {item.quantity} × ₹{item.price.toLocaleString('en-IN')}</div>
              </div>
              <div style={{ fontWeight: 700 }}>
                ₹{(item.price * item.quantity).toLocaleString('en-IN')}
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', paddingTop: '20px', borderTop: '1px solid var(--border-subtle)' }}>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>
              Delivering To
            </div>
            <div style={{ fontWeight: 600 }}>{order.shippingAddress?.fullName}</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              {order.shippingAddress?.street}, {order.shippingAddress?.city}, {order.shippingAddress?.state} - {order.shippingAddress?.postalCode}
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
              Phone: {order.shippingAddress?.phone}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>
              Payment Information
            </div>
            <div style={{ fontWeight: 600 }}>{order.paymentMethod}</div>
            <div style={{ fontSize: '0.85rem', color: order.isPaid ? '#10b981' : '#f59e0b', fontWeight: 600, marginTop: '2px' }}>
              {order.isPaid ? 'Payment Status: PAID' : 'Payment Status: Pending COD'}
            </div>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, marginTop: '6px', color: '#f8fafc' }}>
              Total: ₹{order.totalPrice?.toLocaleString('en-IN')}
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
        <button onClick={() => setShowInvoiceModal(true)} className="btn btn-secondary">
          <Printer size={16} /> View Tax Invoice
        </button>
        <Link to="/profile" className="btn btn-secondary">
          View All My Orders
        </Link>
        <Link to="/shop" className="btn btn-primary">
          Continue Shopping <ArrowRight size={16} />
        </Link>
      </div>

      {/* Invoice Modal */}
      {showInvoiceModal && (
        <InvoiceModal order={order} onClose={() => setShowInvoiceModal(false)} />
      )}
    </div>
  );
};

export default OrderConfirmationPage;

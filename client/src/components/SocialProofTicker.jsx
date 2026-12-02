import React, { useState, useEffect } from 'react';
import { ShoppingBag, X, CheckCircle, Sparkles } from 'lucide-react';

const recentSales = [
  {
    name: 'Aarav from Bengaluru',
    product: 'AeroPulse Wireless Studio Pro',
    time: '2 minutes ago',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=150&q=80',
    price: '₹18,999'
  },
  {
    name: 'Rohan from Mumbai',
    product: 'OmniWatch Ultra Titanium X',
    time: '4 minutes ago',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=150&q=80',
    price: '₹32,999'
  },
  {
    name: 'Priya from Gurugram',
    product: 'CyberBook Pro 16 M-Edition',
    time: '7 minutes ago',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=150&q=80',
    price: '₹1,49,999'
  },
  {
    name: 'Vikram from Hyderabad',
    product: 'Vortex Mechanical Keyboard RGB',
    time: '11 minutes ago',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=150&q=80',
    price: '₹9,499'
  },
  {
    name: 'Ananya from Pune',
    product: 'Apex 34" Curved QD-OLED 240Hz',
    time: '15 minutes ago',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=150&q=80',
    price: '₹64,999'
  }
];

const SocialProofTicker = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [visible, setVisible] = useState(false);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    if (closed) return;

    // Show popup 4 seconds after page load
    const initialTimer = setTimeout(() => {
      setVisible(true);
    }, 3500);

    // Rotate every 15 seconds
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setCurrentIdx((prev) => (prev + 1) % recentSales.length);
        setVisible(true);
      }, 800);
    }, 14000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [closed]);

  if (closed || !visible) return null;

  const sale = recentSales[currentIdx];

  return (
    <div
      className="animate-fade-in"
      style={{
        position: 'fixed',
        bottom: '24px',
        left: '24px',
        zIndex: 900,
        maxWidth: '340px',
        background: 'rgba(15, 23, 42, 0.95)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(99, 102, 241, 0.35)',
        borderRadius: '14px',
        padding: '12px 14px',
        boxShadow: '0 12px 35px rgba(0,0,0,0.6), 0 0 20px rgba(99, 102, 241, 0.2)',
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }}
    >
      <img
        src={sale.image}
        alt=""
        style={{ width: '48px', height: '48px', borderRadius: '8px', objectFit: 'cover', flexShrink: 0 }}
      />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: '0.75rem', color: '#34d399', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
          <CheckCircle size={11} /> Verified Order • {sale.time}
        </div>
        <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#f8fafc', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {sale.name}
        </div>
        <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          Purchased {sale.product} ({sale.price})
        </div>
      </div>
      <button
        onClick={() => setClosed(true)}
        style={{
          background: 'transparent',
          border: 'none',
          color: 'var(--text-muted)',
          cursor: 'pointer',
          padding: '2px',
          alignSelf: 'flex-start'
        }}
        title="Dismiss notifications"
      >
        <X size={14} />
      </button>
    </div>
  );
};

export default SocialProofTicker;

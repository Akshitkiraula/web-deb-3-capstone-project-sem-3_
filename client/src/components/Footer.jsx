import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, RotateCcw, Headphones, Code2 } from 'lucide-react';

const Footer = () => {
  return (
    <footer
      style={{
        background: '#070a10',
        borderTop: '1px solid var(--border-subtle)',
        marginTop: '60px',
        paddingTop: '50px',
        paddingBottom: '30px'
      }}
    >
      <div className="container">
        {/* Features bar */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '24px',
            paddingBottom: '40px',
            borderBottom: '1px solid var(--border-subtle)',
            marginBottom: '40px'
          }}
        >
          <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
            <div style={{ width: '46px', height: '46px', borderRadius: '12px', background: 'rgba(99,102,241,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#818cf8' }}>
              <Truck size={24} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Pan-India Free Delivery</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>On all orders above ₹50,000</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
            <div style={{ width: '46px', height: '46px', borderRadius: '12px', background: 'rgba(16,185,129,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#34d399' }}>
              <ShieldCheck size={24} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>100% Genuine Tech</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Official brand warranty included</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
            <div style={{ width: '46px', height: '46px', borderRadius: '12px', background: 'rgba(236,72,153,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f472b6' }}>
              <RotateCcw size={24} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>7-Day Easy Returns</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Instant refund simulation</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
            <div style={{ width: '46px', height: '46px', borderRadius: '12px', background: 'rgba(245,158,11,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fbbf24' }}>
              <Headphones size={24} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>24/7 Dedicated Support</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Live chat & ticketing assistance</div>
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '30px', marginBottom: '40px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
              <span style={{ fontSize: '22px' }}>⚡</span>
              <span style={{ fontSize: '1.25rem', fontWeight: 800 }}>NEXUS<span style={{ color: '#6366f1' }}>MART</span></span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '16px' }}>
              Premier destination for flagship developer workstations, audiophile sound equipment, and competitive esports gear with verified pan-India express fulfillment.
            </p>
            <div className="badge badge-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ShieldCheck size={14} /> Authorized Premium Hardware Retailer
            </div>
          </div>

          <div>
            <div style={{ fontWeight: 700, marginBottom: '14px', color: '#fff' }}>Shop Categories</div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              <li><Link to="/shop?category=Electronics%20%26%20Audio">Electronics & Audio</Link></li>
              <li><Link to="/shop?category=Smart%20Wearables">Smart Wearables</Link></li>
              <li><Link to="/shop?category=Laptops%20%26%20Workstations">Laptops & Workstations</Link></li>
              <li><Link to="/shop?category=Gaming%20Gear">Gaming Gear & Peripherals</Link></li>
            </ul>
          </div>

          <div>
            <div style={{ fontWeight: 700, marginBottom: '14px', color: '#fff' }}>Quick Navigation</div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              <li><Link to="/shop">Product Catalog</Link></li>
              <li><Link to="/cart">Cart & Checkout Flow</Link></li>
              <li><Link to="/profile">Customer Profile & Tracking</Link></li>
              <li><Link to="/admin">Admin Control Panel</Link></li>
            </ul>
          </div>

          <div>
            <div style={{ fontWeight: 700, marginBottom: '14px', color: '#fff' }}>Technology Stack</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <span className="badge" style={{ background: 'rgba(255,255,255,0.06)' }}>React 18</span>
              <span className="badge" style={{ background: 'rgba(255,255,255,0.06)' }}>Node.js & Express</span>
              <span className="badge" style={{ background: 'rgba(255,255,255,0.06)' }}>MongoDB & Mongoose</span>
              <span className="badge" style={{ background: 'rgba(255,255,255,0.06)' }}>JWT & Bcrypt</span>
              <span className="badge" style={{ background: 'rgba(255,255,255,0.06)' }}>Vite</span>
              <span className="badge" style={{ background: 'rgba(255,255,255,0.06)' }}>RESTful APIs</span>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div style={{ textAlign: 'center', paddingTop: '20px', borderTop: '1px solid var(--border-subtle)', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
          © 2026 NexusMart Technologies Inc. All rights reserved. Precision engineered for high-performance hardware enthusiasts.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

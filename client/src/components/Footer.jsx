import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, RotateCcw, Headphones } from 'lucide-react';

const Footer = () => {
  return (
    <footer
      className="no-print"
      style={{
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-subtle)',
        marginTop: '72px',
        paddingTop: '48px',
        paddingBottom: '76px'
      }}
    >
      <div className="container">
        {/* 4 Fulfillment Guarantee Tiles */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
            gap: '16px',
            paddingBottom: '40px',
            borderBottom: '1px solid var(--border-subtle)',
            marginBottom: '40px'
          }}
        >
          {[
            {
              icon: Truck,
              title: 'Pan-India Air Shipping',
              sub: 'Complimentary above ₹50,000',
              accent: 'var(--accent-cyan)'
            },
            {
              icon: ShieldCheck,
              title: '2-Year Official Warranty',
              sub: 'Authorized brand coverage',
              accent: 'var(--accent-success)'
            },
            {
              icon: RotateCcw,
              title: '7-Day Easy Replacement',
              sub: 'Doorstep inspection & pickup',
              accent: 'var(--accent-signal)'
            },
            {
              icon: Headphones,
              title: 'Specialist Support',
              sub: 'Mon–Sat · 9:00 AM to 8:00 PM IST',
              accent: 'var(--text-primary)'
            }
          ].map((tile) => {
            const Icon = tile.icon;
            return (
              <div
                key={tile.title}
                className="surface-card"
                style={{
                  padding: '16px',
                  display: 'flex',
                  gap: '14px',
                  alignItems: 'center'
                }}
              >
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: tile.accent,
                    flexShrink: 0
                  }}
                >
                  <Icon size={20} strokeWidth={1.8} />
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                    {tile.title}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                    {tile.sub}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Store Navigation & Studio Info */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
            gap: '32px',
            marginBottom: '40px'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <rect width="32" height="32" rx="6" fill="#161923" stroke="rgba(255,255,255,0.18)" strokeWidth="1.2" />
                <rect x="7" y="7" width="7.5" height="18" fill="#F4F6FA" />
                <rect x="17.5" y="7" width="7.5" height="7.5" fill="#FF5C28" />
                <rect x="17.5" y="17.5" width="7.5" height="7.5" fill="#22D3EE" />
              </svg>
              <span style={{ fontSize: '1.1rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
                nexusmart
              </span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '14px' }}>
              Curated audio gear, creator workstations, wearables, and competitive peripherals shipped directly from our Bengaluru fulfillment center.
            </p>
            <div
              className="mono"
              style={{
                display: 'inline-block',
                fontSize: '0.74rem',
                color: 'var(--text-muted)',
                padding: '4px 8px',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-xs)'
              }}
            >
              GSTIN: 29AAACN8921K1ZM
            </div>
          </div>

          <div>
            <div className="mono" style={{ fontWeight: 600, fontSize: '0.76rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '14px', color: 'var(--text-muted)' }}>
              Departments
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              <li><Link to="/shop?category=Electronics%20%26%20Audio">Electronics &amp; Audio</Link></li>
              <li><Link to="/shop?category=Smart%20Wearables">Smart Wearables</Link></li>
              <li><Link to="/shop?category=Laptops%20%26%20Workstations">Laptops &amp; Workstations</Link></li>
              <li><Link to="/shop?category=Gaming%20Gear">Gaming Gear</Link></li>
            </ul>
          </div>

          <div>
            <div className="mono" style={{ fontWeight: 600, fontSize: '0.76rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '14px', color: 'var(--text-muted)' }}>
              Customer Account
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              <li><Link to="/shop">Browse Full Catalog</Link></li>
              <li><Link to="/cart">Shopping Bag</Link></li>
              <li><Link to="/wishlist">Saved Wishlist</Link></li>
              <li><Link to="/profile">Orders &amp; Tracking</Link></li>
              <li><Link to="/admin">Store Management</Link></li>
            </ul>
          </div>

          <div>
            <div className="mono" style={{ fontWeight: 600, fontSize: '0.76rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '14px', color: 'var(--text-muted)' }}>
              Fulfillment Studio
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
              <div>100 Silicon Boulevard, Indiranagar</div>
              <div>Bengaluru, Karnataka 560001</div>
              <div style={{ marginTop: '8px', color: 'var(--text-primary)', fontWeight: 600 }}>
                support@nexusmart.in
              </div>
              <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--accent-cyan)', marginTop: '4px' }}>
                +91 80 4120 9800
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Line */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            paddingTop: '20px',
            borderTop: '1px solid var(--border-subtle)',
            fontSize: '0.8rem',
            color: 'var(--text-muted)'
          }}
        >
          <span>© 2026 Nexus Retail Technologies India Pvt. Ltd.</span>
          <span className="mono" style={{ fontSize: '0.74rem' }}>
            PRICES INCLUSIVE OF APPLICABLE GST · INSURED EXPRESS DELIVERY
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

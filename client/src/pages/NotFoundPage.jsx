import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <div className="container animate-fade-in" style={{ padding: '88px 24px', textAlign: 'center' }}>
      <div className="surface-card" style={{ maxWidth: '480px', margin: '0 auto', padding: '52px 30px' }}>
        <div className="section-kicker" style={{ marginBottom: '12px' }}>
          SIGNAL LOST // ROUTE UNRESOLVED
        </div>
        <div
          className="mono"
          style={{
            fontSize: '4rem',
            fontWeight: 700,
            color: 'var(--accent-signal)',
            lineHeight: 1,
            textShadow: '0 0 28px rgba(255, 92, 40, 0.3)'
          }}
        >
          404
        </div>
        <h1 style={{ fontSize: '1.55rem', fontWeight: 700, margin: '14px 0 8px' }}>
          Page Not Found
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '28px' }}>
          The link you followed may be outdated or the hardware route has moved.
        </p>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn-primary">
            <ArrowLeft size={15} /> Return Home
          </Link>
          <Link to="/shop" className="btn btn-secondary">
            <Compass size={15} /> Browse Shop
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;

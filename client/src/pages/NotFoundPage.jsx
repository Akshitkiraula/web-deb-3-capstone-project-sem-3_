import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <div className="container" style={{ padding: '100px 24px', textAlign: 'center' }}>
      <div className="glass-card" style={{ maxWidth: '480px', margin: '0 auto', padding: '60px 30px' }}>
        <div style={{ fontSize: '72px', fontWeight: 800, color: 'var(--accent-primary)', lineHeight: 1 }}>
          404
        </div>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 800, margin: '14px 0 8px' }}>
          Page Not Found
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '28px' }}>
          The link you followed may be broken or the page may have been moved.
        </p>
        <Link to="/" className="btn btn-primary">
          <ArrowLeft size={16} /> Return to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;

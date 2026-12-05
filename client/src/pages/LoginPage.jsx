import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Lock, Mail, ArrowRight, Shield, User, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirect = new URLSearchParams(location.search).get('redirect') || '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const result = await login(email, password);
    if (result.success) {
      if (redirect) {
        navigate(`/${redirect}`);
      } else if (result.user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } else {
      setError(result.error);
    }
  };

  const autofillDemo = (role) => {
    if (role === 'admin') {
      setEmail('admin@nexus.com');
      setPassword('password123');
    } else {
      setEmail('aarav@gmail.com');
      setPassword('password123');
    }
  };

  return (
    <div
      className="container animate-fade-in"
      style={{
        padding: '64px 24px',
        display: 'flex',
        justifyContent: 'center',
        position: 'relative'
      }}
    >
      <div
        className="surface-card"
        style={{
          width: '100%',
          maxWidth: '440px',
          padding: '36px 32px',
          border: '1px solid var(--border-strong)',
          boxShadow: '0 24px 64px rgba(0,0,0,0.65), 0 0 42px rgba(255, 92, 40, 0.09)'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '26px' }}>
          <svg
            width="38"
            height="38"
            viewBox="0 0 32 32"
            fill="none"
            style={{ margin: '0 auto 14px', display: 'block' }}
            aria-hidden="true"
          >
            <rect width="32" height="32" rx="7" fill="#11131B" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" />
            <rect x="7" y="7" width="7.5" height="18" fill="#F4F6FA" />
            <rect x="17.5" y="7" width="7.5" height="7.5" fill="#FF5C28" />
            <rect x="17.5" y="17.5" width="7.5" height="7.5" fill="#22D3EE" />
          </svg>
          <div className="section-kicker" style={{ marginBottom: '8px' }}>
            STUDIO ACCESS
          </div>
          <h1 style={{ fontSize: '1.65rem', fontWeight: 700, letterSpacing: '-0.025em' }}>
            Sign in to NexusMart
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: '4px' }}>
            Access your orders, saved addresses, and wishlist.
          </p>
        </div>

        {error && (
          <div
            className="badge badge-danger"
            style={{
              width: '100%',
              padding: '10px 12px',
              marginBottom: '18px',
              textTransform: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <AlertCircle size={15} /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail
                size={15}
                style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)'
                }}
              />
              <input
                type="email"
                required
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input"
                style={{ paddingLeft: '36px' }}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <div style={{ position: 'relative' }}>
              <Lock
                size={15}
                style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)'
                }}
              />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-input"
                style={{ paddingLeft: '36px' }}
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-lg"
            style={{ width: '100%', marginTop: '6px', marginBottom: '20px' }}
            disabled={loading}
          >
            {loading ? 'Signing In...' : 'Sign In'} <ArrowRight size={17} />
          </button>
        </form>

        {/* Discreet Demo Credentials Box */}
        <div
          style={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-subtle)',
            padding: '12px',
            borderRadius: 'var(--radius-sm)',
            marginBottom: '20px'
          }}
        >
          <div
            className="mono"
            style={{
              fontSize: '0.68rem',
              color: 'var(--accent-cyan)',
              marginBottom: '8px',
              textTransform: 'uppercase',
              letterSpacing: '0.07em'
            }}
          >
            Quick Fill Demo Accounts
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            <button
              type="button"
              onClick={() => autofillDemo('customer')}
              className="btn btn-secondary btn-sm"
            >
              <User size={13} /> Customer
            </button>
            <button
              type="button"
              onClick={() => autofillDemo('admin')}
              className="btn btn-secondary btn-sm"
            >
              <Shield size={13} color="var(--accent-signal)" /> Admin
            </button>
          </div>
        </div>

        <div style={{ textAlign: 'center', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          New to NexusMart?{' '}
          <Link
            to={`/register${redirect ? `?redirect=${redirect}` : ''}`}
            style={{ color: 'var(--accent-signal)', fontWeight: 600 }}
          >
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

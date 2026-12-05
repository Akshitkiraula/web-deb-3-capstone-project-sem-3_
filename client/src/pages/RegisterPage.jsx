import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Lock, Mail, User, ArrowRight, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('customer');
  const [error, setError] = useState('');
  const { register, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirect = new URLSearchParams(location.search).get('redirect') || '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    const result = await register(name, email, password, role);
    if (result.success) {
      if (redirect) {
        navigate(`/${redirect}`);
      } else if (role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '64px 24px', display: 'flex', justifyContent: 'center' }}>
      <div
        className="surface-card"
        style={{
          width: '100%',
          maxWidth: '440px',
          padding: '36px 32px',
          border: '1px solid var(--border-strong)',
          boxShadow: '0 24px 64px rgba(0,0,0,0.65), 0 0 42px rgba(34, 211, 238, 0.08)'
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
            NEW REGISTRATION
          </div>
          <h1 style={{ fontSize: '1.65rem', fontWeight: 700, letterSpacing: '-0.025em' }}>
            Create an Account
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: '4px' }}>
            Save hardware configurations, track shipments, and manage invoices.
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
            <label className="form-label">Full Name</label>
            <div style={{ position: 'relative' }}>
              <User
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
                type="text"
                required
                placeholder="Rohan Varma"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="form-input"
                style={{ paddingLeft: '36px' }}
              />
            </div>
          </div>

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
                placeholder="rohan@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input"
                style={{ paddingLeft: '36px' }}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Password (Min 6 characters)</label>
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

          <div className="form-group">
            <label className="form-label">Account Type</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '4px' }}>
              <button
                type="button"
                onClick={() => setRole('customer')}
                style={{
                  padding: '9px',
                  borderRadius: 'var(--radius-sm)',
                  border: role === 'customer' ? '1.5px solid var(--accent-signal)' : '1px solid var(--border-subtle)',
                  background: role === 'customer' ? 'var(--accent-signal-soft)' : 'var(--bg-secondary)',
                  color: role === 'customer' ? 'var(--text-primary)' : 'var(--text-secondary)',
                  fontWeight: 600,
                  fontSize: '0.84rem'
                }}
              >
                Customer
              </button>
              <button
                type="button"
                onClick={() => setRole('admin')}
                style={{
                  padding: '9px',
                  borderRadius: 'var(--radius-sm)',
                  border: role === 'admin' ? '1.5px solid var(--accent-signal)' : '1px solid var(--border-subtle)',
                  background: role === 'admin' ? 'var(--accent-signal-soft)' : 'var(--bg-secondary)',
                  color: role === 'admin' ? 'var(--text-primary)' : 'var(--text-secondary)',
                  fontWeight: 600,
                  fontSize: '0.84rem'
                }}
              >
                Store Admin
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-lg"
            style={{ width: '100%', marginTop: '8px', marginBottom: '20px' }}
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Create Account'} <ArrowRight size={17} />
          </button>
        </form>

        <div style={{ textAlign: 'center', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          Already have an account?{' '}
          <Link
            to={`/login${redirect ? `?redirect=${redirect}` : ''}`}
            style={{ color: 'var(--accent-signal)', fontWeight: 600 }}
          >
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;

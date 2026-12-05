import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  ShoppingBag,
  Heart,
  Search,
  User as UserIcon,
  LogOut,
  LayoutDashboard,
  Menu,
  X,
  ChevronDown
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { AVATAR_FALLBACK_IMAGE } from '../utils/imageFallback';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartCount, wishlist } = useCart();
  const [keyword, setKeyword] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);
  const searchInputRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        document.activeElement?.tagName !== 'SELECT'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    setUserDropdown(false);
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (keyword.trim()) {
      navigate(`/shop?keyword=${encodeURIComponent(keyword.trim())}`);
      setKeyword('');
      setMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { label: 'All Hardware', to: '/shop' },
    { label: 'Audio', to: '/shop?category=Electronics%20%26%20Audio' },
    { label: 'Wearables', to: '/shop?category=Smart%20Wearables' },
    { label: 'Workstations', to: '/shop?category=Laptops%20%26%20Workstations' },
    { label: 'Gaming', to: '/shop?category=Gaming%20Gear' }
  ];

  return (
    <header
      className="no-print"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: 'var(--bg-glass)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        borderBottom: '1px solid var(--border-subtle)'
      }}
    >
      {/* Slim Telemetry Utility Announcement Strip */}
      <div
        className="nav-announce-bar"
        style={{
          background: '#050609',
          borderBottom: '1px solid var(--border-subtle)',
          color: 'var(--text-secondary)',
          fontSize: '0.74rem',
          padding: '7px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '8px',
          letterSpacing: '0.02em'
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
          <span
            className="pulse-dot"
            style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              background: 'var(--accent-success)',
              boxShadow: '0 0 8px var(--accent-success)',
              display: 'inline-block'
            }}
          />
          <span className="mono" style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
            BLR HUB LIVE
          </span>
        </span>
        <span className="nav-announce-sep" style={{ color: 'var(--border-strong)' }}>|</span>
        <span>
          Free express air dispatch above{' '}
          <strong className="mono" style={{ color: 'var(--text-primary)' }}>
            ₹50,000
          </strong>
        </span>
        <span className="nav-announce-sep" style={{ color: 'var(--border-strong)' }}>|</span>
        <span>
          Save 20% with code{' '}
          <strong
            className="mono"
            style={{
              color: 'var(--accent-signal)',
              background: 'var(--accent-signal-soft)',
              padding: '1px 6px',
              borderRadius: '3px',
              border: '1px solid rgba(255, 92, 40, 0.35)',
              fontWeight: 700
            }}
          >
            CAPSTONE20
          </strong>
        </span>
      </div>

      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '68px',
          gap: '18px'
        }}
      >
        {/* Brand Wordmark & Geometric Mark */}
        <Link
          to="/"
          style={{ display: 'flex', alignItems: 'center', gap: '11px', flexShrink: 0 }}
          onClick={() => setMobileMenuOpen(false)}
        >
          <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <rect width="32" height="32" rx="7" fill="#161923" stroke="rgba(255,255,255,0.18)" strokeWidth="1.2" />
            <rect x="7" y="7" width="7.5" height="18" fill="#F4F6FA" />
            <rect x="17.5" y="7" width="7.5" height="7.5" fill="#FF5C28" />
            <rect x="17.5" y="17.5" width="7.5" height="7.5" fill="#22D3EE" />
          </svg>
          <div style={{ lineHeight: 1 }}>
            <span
              style={{
                fontSize: '1.14rem',
                fontWeight: 700,
                letterSpacing: '-0.03em',
                color: 'var(--text-primary)'
              }}
            >
              nexusmart
            </span>
            <span
              className="mono nav-brand-sub"
              style={{
                display: 'block',
                fontSize: '0.6rem',
                color: 'var(--accent-cyan)',
                letterSpacing: '0.1em',
                marginTop: '3px',
                textTransform: 'uppercase'
              }}
            >
              Precision Studio
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="nav-desktop-links">
          {navLinks.map((item) => {
            const isActive = location.pathname + location.search === item.to;
            return (
              <Link
                key={item.label}
                to={item.to}
                style={{
                  fontSize: '0.88rem',
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                  borderBottom: isActive ? '2px solid var(--accent-signal)' : '2px solid transparent',
                  paddingBottom: '4px',
                  paddingTop: '4px'
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Search with / shortcut */}
        <form onSubmit={handleSearch} className="nav-search-desktop" style={{ position: 'relative' }}>
          <Search
            size={15}
            style={{
              position: 'absolute',
              left: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-muted)',
              pointerEvents: 'none'
            }}
          />
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Search headphones, laptops, mice..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="form-input"
            style={{
              padding: '8px 34px 8px 36px',
              fontSize: '0.84rem',
              background: 'rgba(17, 19, 27, 0.9)'
            }}
          />
          <kbd
            className="mono"
            style={{
              position: 'absolute',
              right: '9px',
              top: '50%',
              transform: 'translateY(-50%)',
              fontSize: '0.68rem',
              color: 'var(--text-muted)',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '4px',
              padding: '1px 6px',
              pointerEvents: 'none'
            }}
          >
            /
          </kbd>
        </form>

        {/* Right Actions */}
        <div className="nav-actions" style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
          {user?.role === 'admin' && (
            <Link
              to="/admin"
              className="btn btn-secondary btn-sm nav-desktop-links"
              style={{ gap: '6px' }}
            >
              <LayoutDashboard size={14} color="var(--accent-cyan)" /> Admin
            </Link>
          )}

          {/* Wishlist */}
          <Link
            to="/wishlist"
            style={{
              position: 'relative',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '38px',
              height: '38px',
              borderRadius: 'var(--radius-sm)',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)'
            }}
            title="Wishlist"
            aria-label="Wishlist"
          >
            <Heart size={18} strokeWidth={1.8} />
            {wishlist.length > 0 && (
              <span
                className="mono"
                style={{
                  position: 'absolute',
                  top: '-5px',
                  right: '-5px',
                  background: 'var(--accent-cyan)',
                  color: 'var(--text-inverse)',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  minWidth: '18px',
                  height: '18px',
                  padding: '0 4px',
                  borderRadius: '999px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 0 10px rgba(34, 211, 238, 0.4)'
                }}
              >
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* Bag / Cart */}
          <Link
            to="/cart"
            style={{
              position: 'relative',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '38px',
              height: '38px',
              borderRadius: 'var(--radius-sm)',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)'
            }}
            title="Shopping Bag"
            aria-label="Shopping Bag"
          >
            <ShoppingBag size={18} strokeWidth={1.8} />
            {cartCount > 0 && (
              <span
                className="mono"
                style={{
                  position: 'absolute',
                  top: '-5px',
                  right: '-5px',
                  background: 'var(--accent-signal)',
                  color: '#fff',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  minWidth: '18px',
                  height: '18px',
                  padding: '0 4px',
                  borderRadius: '999px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 0 10px rgba(255, 92, 40, 0.45)'
                }}
              >
                {cartCount}
              </span>
            )}
          </Link>

          {/* User Account */}
          {user ? (
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setUserDropdown(!userDropdown)}
                className="nav-user-pill"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-strong)',
                  padding: '4px 10px 4px 5px',
                  borderRadius: 'var(--radius-full)',
                  color: 'var(--text-primary)'
                }}
              >
                <img
                  src={user.avatar || AVATAR_FALLBACK_IMAGE}
                  alt={user.name}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = AVATAR_FALLBACK_IMAGE;
                  }}
                  style={{ width: '26px', height: '26px', borderRadius: '50%', objectFit: 'cover' }}
                />
                <span className="nav-user-name" style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                  {user.name.split(' ')[0]}
                </span>
                <ChevronDown size={14} color="var(--text-muted)" />
              </button>

              {userDropdown && (
                <div
                  className="modal-panel animate-fade-in"
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: '46px',
                    width: '236px',
                    padding: '8px',
                    zIndex: 200
                  }}
                >
                  <div
                    style={{
                      padding: '8px 10px',
                      borderBottom: '1px solid var(--border-subtle)',
                      marginBottom: '6px'
                    }}
                  >
                    <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{user.name}</div>
                    <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      {user.email}
                    </div>
                  </div>

                  <Link
                    to="/profile"
                    onClick={() => setUserDropdown(false)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 10px',
                      borderRadius: 'var(--radius-xs)',
                      fontSize: '0.86rem',
                      color: 'var(--text-secondary)'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.background = 'var(--bg-surface-hover)';
                      e.currentTarget.style.color = 'var(--text-primary)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = 'var(--text-secondary)';
                    }}
                  >
                    <UserIcon size={15} /> Orders &amp; Profile
                  </Link>

                  {user.role === 'admin' && (
                    <Link
                      to="/admin"
                      onClick={() => setUserDropdown(false)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '8px 10px',
                        borderRadius: 'var(--radius-xs)',
                        fontSize: '0.86rem',
                        color: 'var(--accent-cyan)',
                        fontWeight: 600
                      }}
                      onMouseOver={(e) => (e.currentTarget.style.background = 'var(--bg-surface-hover)')}
                      onMouseOut={(e) => (e.currentTarget.style.background = 'transparent')}
                    >
                      <LayoutDashboard size={15} /> Store Admin Console
                    </Link>
                  )}

                  <button
                    onClick={() => {
                      logout();
                      setUserDropdown(false);
                      navigate('/login');
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      width: '100%',
                      padding: '8px 10px',
                      borderRadius: 'var(--radius-xs)',
                      fontSize: '0.86rem',
                      color: '#f87171',
                      textAlign: 'left',
                      marginTop: '4px'
                    }}
                    onMouseOver={(e) => (e.currentTarget.style.background = 'var(--accent-danger-soft)')}
                    onMouseOut={(e) => (e.currentTarget.style.background = 'transparent')}
                  >
                    <LogOut size={15} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="nav-desktop-links" style={{ gap: '8px' }}>
              <Link to="/login" className="btn btn-ghost btn-sm">
                Sign In
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Account
              </Link>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="nav-mobile-toggle btn btn-secondary btn-sm"
            style={{ padding: '8px' }}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="animate-fade-in"
          style={{
            background: 'var(--bg-secondary)',
            borderTop: '1px solid var(--border-subtle)',
            borderBottom: '1px solid var(--border-strong)',
            padding: '16px 20px 24px'
          }}
        >
          <form onSubmit={handleSearch} style={{ position: 'relative', marginBottom: '16px' }}>
            <Search
              size={16}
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
              placeholder="Search hardware..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="form-input"
              style={{ paddingLeft: '36px' }}
            />
          </form>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '16px' }}>
            {navLinks.map((item) => {
              const isActive = location.pathname + location.search === item.to;
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{
                    padding: '11px 10px',
                    fontWeight: isActive ? 700 : 500,
                    borderBottom: '1px solid var(--border-subtle)',
                    color: isActive ? 'var(--accent-signal)' : 'var(--text-primary)'
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {!user && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="btn btn-secondary"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="btn btn-primary"
              >
                Create Account
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;

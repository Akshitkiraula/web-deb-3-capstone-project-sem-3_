import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, Search, User as UserIcon, LogOut, LayoutDashboard, Shield, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, logout, login } = useAuth();
  const { cartCount, wishlist } = useCart();
  const [keyword, setKeyword] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);
  const [activeTheme, setActiveTheme] = useState('indigo');
  const navigate = useNavigate();

  const handleSetTheme = (theme) => {
    setActiveTheme(theme);
    if (theme === 'emerald') {
      document.documentElement.style.setProperty('--accent-primary', '#10b981');
      document.documentElement.style.setProperty('--accent-primary-hover', '#059669');
      document.documentElement.style.setProperty('--accent-glow', 'rgba(16, 185, 129, 0.4)');
      document.documentElement.style.setProperty('--border-focus', '#10b981');
    } else if (theme === 'rose') {
      document.documentElement.style.setProperty('--accent-primary', '#f43f5e');
      document.documentElement.style.setProperty('--accent-primary-hover', '#e11d48');
      document.documentElement.style.setProperty('--accent-glow', 'rgba(244, 63, 94, 0.4)');
      document.documentElement.style.setProperty('--border-focus', '#f43f5e');
    } else {
      document.documentElement.style.setProperty('--accent-primary', '#6366f1');
      document.documentElement.style.setProperty('--accent-primary-hover', '#4f46e5');
      document.documentElement.style.setProperty('--accent-glow', 'rgba(99, 102, 241, 0.35)');
      document.documentElement.style.setProperty('--border-focus', '#6366f1');
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (keyword.trim()) {
      navigate(`/shop?keyword=${encodeURIComponent(keyword.trim())}`);
      setKeyword('');
    }
  };

  const quickSwitchRole = async (targetRole) => {
    if (targetRole === 'admin') {
      await login('admin@nexus.com', 'password123');
      navigate('/admin');
    } else {
      await login('aarav@gmail.com', 'password123');
      navigate('/');
    }
    setUserDropdown(false);
  };

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: 'rgba(10, 13, 20, 0.85)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border-subtle)'
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '72px', gap: '20px' }}>
        {/* Brand Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 15px rgba(99, 102, 241, 0.4)'
            }}
          >
            <span style={{ fontSize: '20px', fontWeight: 'bold' }}>⚡</span>
          </div>
          <div>
            <span style={{ fontSize: '1.35rem', fontWeight: 800, letterSpacing: '-0.02em', color: '#f8fafc' }}>
              NEXUS<span style={{ color: '#6366f1' }}>MART</span>
            </span>
            <span style={{ display: 'block', fontSize: '0.65rem', color: '#94a3b8', marginTop: '-3px', letterSpacing: '0.08em' }}>
              PREMIUM HARDWARE STORE
            </span>
          </div>
        </Link>

        {/* Search Bar */}
        <form
          onSubmit={handleSearch}
          style={{
            flex: 1,
            maxWidth: '460px',
            position: 'relative',
            display: 'flex',
            alignItems: 'center'
          }}
        >
          <Search
            size={18}
            style={{
              position: 'absolute',
              left: '14px',
              color: 'var(--text-muted)',
              pointerEvents: 'none'
            }}
          />
          <input
            type="text"
            placeholder="Search electronics, wearables, laptops, gaming gear..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 14px 10px 42px',
              borderRadius: 'var(--radius-full)',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
              fontSize: '0.9rem'
            }}
          />
        </form>

        {/* Desktop Nav Items */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '22px' }}>
          <Link
            to="/shop"
            style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-secondary)' }}
            onMouseOver={(e) => (e.currentTarget.style.color = '#fff')}
            onMouseOut={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
          >
            Explore Catalog
          </Link>

          {user?.role === 'admin' && (
            <Link
              to="/admin"
              className="badge badge-primary"
              style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px' }}
            >
              <LayoutDashboard size={14} /> Admin Portal
            </Link>
          )}

          {/* Wishlist */}
          <Link
            to="/wishlist"
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              color: 'var(--text-secondary)',
              transition: 'color 0.2s'
            }}
            title="Wishlist"
          >
            <Heart size={22} />
            {wishlist.length > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '-8px',
                  right: '-10px',
                  background: '#ec4899',
                  color: '#fff',
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* Theme Ambiance Switcher */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              background: 'rgba(255, 255, 255, 0.05)',
              padding: '4px 8px',
              borderRadius: '999px',
              border: '1px solid var(--border-subtle)'
            }}
            title="Switch UI Ambiance Theme"
          >
            <button
              onClick={() => handleSetTheme('indigo')}
              style={{
                width: '14px',
                height: '14px',
                borderRadius: '50%',
                background: '#6366f1',
                border: activeTheme === 'indigo' ? '2px solid #fff' : 'none',
                cursor: 'pointer'
              }}
              title="Cyber Indigo"
            />
            <button
              onClick={() => handleSetTheme('emerald')}
              style={{
                width: '14px',
                height: '14px',
                borderRadius: '50%',
                background: '#10b981',
                border: activeTheme === 'emerald' ? '2px solid #fff' : 'none',
                cursor: 'pointer'
              }}
              title="Matrix Emerald"
            />
            <button
              onClick={() => handleSetTheme('rose')}
              style={{
                width: '14px',
                height: '14px',
                borderRadius: '50%',
                background: '#f43f5e',
                border: activeTheme === 'rose' ? '2px solid #fff' : 'none',
                cursor: 'pointer'
              }}
              title="Neon Rose"
            />
          </div>

          {/* Cart */}
          <Link
            to="/cart"
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              color: 'var(--text-secondary)',
              transition: 'color 0.2s'
            }}
            title="Shopping Cart"
          >
            <ShoppingBag size={22} />
            {cartCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '-8px',
                  right: '-10px',
                  background: 'var(--accent-primary)',
                  color: '#fff',
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 0 10px rgba(99, 102, 241, 0.6)'
                }}
              >
                {cartCount}
              </span>
            )}
          </Link>

          {/* User Account / Auth */}
          {user ? (
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setUserDropdown(!userDropdown)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--border-subtle)',
                  padding: '6px 12px',
                  borderRadius: 'var(--radius-full)',
                  cursor: 'pointer'
                }}
              >
                <img
                  src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                  alt={user.name}
                  style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover' }}
                />
                <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#f8fafc' }}>
                  {user.name.split(' ')[0]}
                </span>
                <span className={`badge ${user.role === 'admin' ? 'badge-primary' : 'badge-success'}`} style={{ fontSize: '0.65rem' }}>
                  {user.role}
                </span>
              </button>

              {userDropdown && (
                <div
                  className="glass-card"
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: '48px',
                    width: '240px',
                    padding: '12px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.6)',
                    zIndex: 200
                  }}
                >
                  <div style={{ padding: '8px 10px', borderBottom: '1px solid var(--border-subtle)', marginBottom: '8px' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{user.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{user.email}</div>
                  </div>

                  <Link
                    to="/profile"
                    onClick={() => setUserDropdown(false)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 10px',
                      borderRadius: '6px',
                      fontSize: '0.9rem',
                      color: 'var(--text-secondary)'
                    }}
                    onMouseOver={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.06)')}
                    onMouseOut={(e) => (e.currentTarget.style.background = 'transparent')}
                  >
                    <UserIcon size={16} /> My Profile & Orders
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
                        borderRadius: '6px',
                        fontSize: '0.9rem',
                        color: '#a5b4fc'
                      }}
                      onMouseOver={(e) => (e.currentTarget.style.background = 'rgba(99,102,241,0.1)')}
                      onMouseOut={(e) => (e.currentTarget.style.background = 'transparent')}
                    >
                      <LayoutDashboard size={16} /> Admin Dashboard
                    </Link>
                  )}

                  {/* Viva Quick Role Switcher */}
                  <div style={{ margin: '8px 0', padding: '8px', background: 'rgba(0,0,0,0.3)', borderRadius: '8px' }}>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '6px', textTransform: 'uppercase' }}>
                      ⚡ Viva Demo Switcher
                    </div>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <button
                        onClick={() => quickSwitchRole('customer')}
                        className="btn btn-secondary btn-sm"
                        style={{ flex: 1, fontSize: '0.75rem', padding: '4px 6px' }}
                      >
                        Customer
                      </button>
                      <button
                        onClick={() => quickSwitchRole('admin')}
                        className="btn btn-primary btn-sm"
                        style={{ flex: 1, fontSize: '0.75rem', padding: '4px 6px' }}
                      >
                        Admin
                      </button>
                    </div>
                  </div>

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
                      borderRadius: '6px',
                      fontSize: '0.9rem',
                      color: '#f87171',
                      background: 'transparent',
                      textAlign: 'left'
                    }}
                    onMouseOver={(e) => (e.currentTarget.style.background = 'rgba(239,68,68,0.1)')}
                    onMouseOut={(e) => (e.currentTarget.style.background = 'transparent')}
                  >
                    <LogOut size={16} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Link to="/login" className="btn btn-secondary btn-sm">
                Sign In
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Register
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;

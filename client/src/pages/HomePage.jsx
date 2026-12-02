import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  Zap,
  Shield,
  Flame,
  Laptop,
  Headphones,
  Watch,
  Gamepad2,
  Clock,
  Tag,
  ShieldCheck,
  Star
} from 'lucide-react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import HardwareConfiguratorModal from '../components/HardwareConfiguratorModal';

const HomePage = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showConfigurator, setShowConfigurator] = useState(false);

  // Dynamic Flash Sale Countdown
  const [timeLeft, setTimeLeft] = useState({ hours: 5, minutes: 24, seconds: 38 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 6, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          api.get('/products?featured=true&limit=8'),
          api.get('/products/categories/all')
        ]);
        setFeaturedProducts(prodRes.data.data || []);
        setCategories(catRes.data.data || []);
      } catch (err) {
        console.error('Error loading home data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const getCatIcon = (catName) => {
    if (catName.includes('Audio') || catName.includes('Electronics')) return <Headphones size={24} color="#818cf8" />;
    if (catName.includes('Wearables')) return <Watch size={24} color="#34d399" />;
    if (catName.includes('Laptops')) return <Laptop size={24} color="#f472b6" />;
    return <Gamepad2 size={24} color="#fbbf24" />;
  };

  return (
    <div className="animate-fade-in">
      {/* Top Flash Offer Announcement Ticker */}
      <div
        style={{
          background: 'linear-gradient(90deg, #4f46e5 0%, #ec4899 50%, #6366f1 100%)',
          color: '#fff',
          padding: '8px 16px',
          textAlign: 'center',
          fontSize: '0.85rem',
          fontWeight: 700,
          letterSpacing: '0.03em',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '12px'
        }}
      >
        <span>⚡ CAPSTONE FLASH DEAL: Use promo code</span>
        <span style={{ background: '#fff', color: '#4338ca', padding: '2px 8px', borderRadius: '4px', fontFamily: 'monospace', fontWeight: 800 }}>
          CAPSTONE20
        </span>
        <span>for 20% Instant Discount on all hardware!</span>
      </div>

      {/* Hero Section */}
      <section style={{ padding: '60px 0 70px', position: 'relative', overflow: 'hidden' }}>
        <div className="container">
          <div
            className="glass-card"
            style={{
              padding: '60px 48px',
              borderRadius: 'var(--radius-lg)',
              background: 'linear-gradient(135deg, rgba(20, 27, 44, 0.9) 0%, rgba(15, 23, 42, 0.8) 100%)',
              border: '1px solid rgba(99, 102, 241, 0.25)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '40px',
              alignItems: 'center'
            }}
          >
            <div>
              <div
                className="badge badge-primary"
                style={{ marginBottom: '18px', padding: '6px 14px', fontSize: '0.8rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              >
                <Sparkles size={14} /> PREMIUM TECH EXCLUSIVE • 2026 EDITION
              </div>

              <h1
                style={{
                  fontSize: 'clamp(2.2rem, 5vw, 3.6rem)',
                  fontWeight: 800,
                  lineHeight: 1.15,
                  letterSpacing: '-0.03em',
                  marginBottom: '20px'
                }}
              >
                Next-Gen Tech, <br />
                <span
                  style={{
                    background: 'linear-gradient(135deg, #818cf8 0%, #c084fc 50%, #f472b6 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                >
                  Engineered to Inspire.
                </span>
              </h1>

              <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '32px', maxWidth: '520px' }}>
                Discover flagship headphones, titanium smartwatches, elite creator workstations and low-latency gaming hardware with seamless full-stack checkout.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
                <Link to="/shop" className="btn btn-primary btn-lg">
                  Explore Catalog <ArrowRight size={18} />
                </Link>
                <button
                  onClick={() => setShowConfigurator(true)}
                  className="btn btn-secondary btn-lg"
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid rgba(236,72,153,0.4)', color: '#f472b6' }}
                >
                  <Sparkles size={18} /> 30s Hardware Matcher
                </button>
                <Link to="/admin" className="btn btn-secondary btn-lg">
                  <Shield size={18} /> Admin Dashboard
                </Link>
              </div>

              {/* Live specs metrics */}
              <div style={{ display: 'flex', gap: '28px', marginTop: '40px', paddingTop: '24px', borderTop: '1px solid var(--border-subtle)' }}>
                <div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#f8fafc' }}>100%</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>MERN Stack Verified</div>
                </div>
                <div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#f8fafc' }}>0ms</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Sandbox Checkout</div>
                </div>
                <div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#f8fafc' }}>REST API</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>JWT + Mongoose</div>
                </div>
              </div>
            </div>

            {/* Hero Visual Mockup */}
            <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  maxWidth: '460px',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
                  border: '1px solid rgba(255, 255, 255, 0.1)'
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80"
                  alt="AeroPulse Studio Pro"
                  style={{ width: '100%', height: '420px', objectFit: 'cover' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    padding: '20px',
                    background: 'linear-gradient(to top, rgba(10,13,20,0.95) 0%, rgba(10,13,20,0) 100%)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end'
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.8rem', color: '#a5b4fc', textTransform: 'uppercase', fontWeight: 700 }}>Featured Showcase</div>
                    <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff' }}>AeroPulse Studio Pro</div>
                    <div style={{ fontSize: '1rem', color: '#10b981', fontWeight: 800 }}>₹18,999</div>
                  </div>
                  <Link to="/product/6601b1b2c3d4e5f6a7b8c901" className="btn btn-primary btn-sm">
                    View <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Partners Strip */}
      <section style={{ padding: '0 0 50px' }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '24px',
              flexWrap: 'wrap',
              padding: '18px 30px',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid var(--border-subtle)'
            }}
          >
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700 }}>
              Authorized Brands:
            </span>
            {['APPLE', 'SONY', 'RAZER', 'LOGITECH', 'ASUS ROG', 'CORSAIR', 'SENNHEISER'].map((brand, i) => (
              <span
                key={i}
                style={{
                  fontSize: '0.9rem',
                  fontWeight: 800,
                  color: 'var(--text-secondary)',
                  letterSpacing: '0.06em',
                  opacity: 0.75
                }}
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Cyber Deal of the Day Banner with Live Countdown Timer */}
      <section style={{ padding: '0 0 60px' }}>
        <div className="container">
          <div
            className="glass-card"
            style={{
              padding: '36px 44px',
              borderRadius: 'var(--radius-lg)',
              background: 'linear-gradient(135deg, rgba(30, 41, 66, 0.85) 0%, rgba(20, 27, 44, 0.95) 100%)',
              border: '1px solid rgba(236, 72, 153, 0.35)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '30px',
              alignItems: 'center'
            }}
          >
            <div>
              <div className="badge badge-warning" style={{ marginBottom: '12px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Flame size={14} /> CYBER DEAL OF THE DAY
              </div>
              <h2 style={{ fontSize: '1.9rem', fontWeight: 800, marginBottom: '10px' }}>
                Apex 34" Curved QD-OLED 240Hz Display
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '20px', lineHeight: 1.6 }}>
                Ultrawide 3440x1440p gaming monitor with infinite contrast, 0.03ms response time and G-Sync HDR True Black 400.
              </p>

              {/* Countdown Ticker Boxes */}
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '24px' }}>
                <div style={{ textAlign: 'center', background: 'rgba(0,0,0,0.4)', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#f8fafc' }}>
                    {String(timeLeft.hours).padStart(2, '0')}
                  </div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Hours</div>
                </div>
                <span style={{ fontSize: '1.4rem', fontWeight: 800, color: '#a5b4fc' }}>:</span>
                <div style={{ textAlign: 'center', background: 'rgba(0,0,0,0.4)', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#f8fafc' }}>
                    {String(timeLeft.minutes).padStart(2, '0')}
                  </div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Mins</div>
                </div>
                <span style={{ fontSize: '1.4rem', fontWeight: 800, color: '#a5b4fc' }}>:</span>
                <div style={{ textAlign: 'center', background: 'rgba(0,0,0,0.4)', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#ec4899' }}>
                    {String(timeLeft.seconds).padStart(2, '0')}
                  </div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Secs</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div>
                  <span style={{ fontSize: '1.8rem', fontWeight: 800, color: '#10b981' }}>₹64,999</span>
                  <span style={{ fontSize: '1rem', color: 'var(--text-muted)', textDecoration: 'line-through', marginLeft: '10px' }}>₹79,999</span>
                </div>
                <Link to="/product/6601b1b2c3d4e5f6a7b8c907" className="btn btn-primary">
                  Claim Deal Now <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            {/* Deal Image */}
            <div style={{ borderRadius: '16px', overflow: 'hidden', height: '280px', border: '1px solid var(--border-subtle)' }}>
              <img
                src="https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80"
                alt="Apex Curved OLED Monitor"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section style={{ padding: '20px 0 60px' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '28px' }}>
            <div>
              <div className="badge badge-primary" style={{ marginBottom: '8px' }}>COLLECTIONS</div>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 800, letterSpacing: '-0.02em' }}>Browse by Category</h2>
            </div>
            <Link to="/shop" style={{ color: 'var(--accent-primary)', fontWeight: 600, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
              View All Categories <ArrowRight size={16} />
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
            {categories.map((cat) => (
              <Link
                key={cat._id || cat.name}
                to={`/shop?category=${encodeURIComponent(cat.name)}`}
                className="glass-card"
                style={{
                  padding: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  cursor: 'pointer'
                }}
              >
                <div
                  style={{
                    width: '52px',
                    height: '52px',
                    borderRadius: '14px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid var(--border-subtle)'
                  }}
                >
                  {getCatIcon(cat.name)}
                </div>
                <div>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '4px' }}>{cat.name}</h4>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {cat.itemCount ? `${cat.itemCount} items listed` : 'Explore hardware'}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section style={{ padding: '20px 0 80px' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '28px' }}>
            <div>
              <div className="badge badge-warning" style={{ marginBottom: '8px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <Flame size={12} /> TOP RATED HARDWARE
              </div>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 800, letterSpacing: '-0.02em' }}>Featured Tech Products</h2>
            </div>
            <Link to="/shop" style={{ color: 'var(--accent-primary)', fontWeight: 600, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
              Browse Complete Catalog <ArrowRight size={16} />
            </Link>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
              Loading products from backend API...
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
              {featuredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Promo Banner */}
      {/* Premium Tech Experience Banner */}
      <section style={{ padding: '0 0 60px' }}>
        <div className="container">
          <div
            className="glass-card"
            style={{
              padding: '48px',
              borderRadius: 'var(--radius-lg)',
              background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.22) 0%, rgba(236, 72, 153, 0.18) 100%)',
              border: '1px solid rgba(99, 102, 241, 0.35)',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '28px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.4), 0 0 30px rgba(99, 102, 241, 0.2)'
            }}
          >
            <div style={{ maxWidth: '640px' }}>
              <div
                className="badge badge-primary"
                style={{
                  marginBottom: '14px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.82rem',
                  letterSpacing: '0.04em'
                }}
              >
                <Sparkles size={14} /> ELEVATE YOUR TECH RIG • 2026 EDITION
              </div>
              <h3 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.2rem)', fontWeight: 800, lineHeight: 1.25, marginBottom: '12px' }}>
                Ready to Experience Next-Gen Performance?
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: 1.6, marginBottom: '20px' }}>
                From studio-grade acoustic clarity to 240Hz OLED gaming displays and aerospace titanium smart wearables — build your dream setup today with guaranteed 2-year warranty and free express air dispatch.
              </p>

              {/* Visual Value Badges */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <span style={{ fontSize: '0.78rem', background: 'rgba(255,255,255,0.06)', border: '1px solid var(--border-subtle)', padding: '5px 12px', borderRadius: '20px', color: '#cbd5e1' }}>
                  ✓ 100% Factory Sealed
                </span>
                <span style={{ fontSize: '0.78rem', background: 'rgba(255,255,255,0.06)', border: '1px solid var(--border-subtle)', padding: '5px 12px', borderRadius: '20px', color: '#cbd5e1' }}>
                  ✓ 2-Year Nexus Warranty
                </span>
                <span style={{ fontSize: '0.78rem', background: 'rgba(255,255,255,0.06)', border: '1px solid var(--border-subtle)', padding: '5px 12px', borderRadius: '20px', color: '#cbd5e1' }}>
                  ✓ 24h Express Air Courier
                </span>
                <span style={{ fontSize: '0.78rem', background: 'rgba(255,255,255,0.06)', border: '1px solid var(--border-subtle)', padding: '5px 12px', borderRadius: '20px', color: '#cbd5e1' }}>
                  ✓ 7-Day Easy Replacement
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', minWidth: '200px' }}>
              <Link to="/shop" className="btn btn-primary btn-lg" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                Explore Hardware <ArrowRight size={18} />
              </Link>
              <button
                onClick={() => setShowConfigurator(true)}
                className="btn btn-secondary btn-lg"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', border: '1px solid rgba(236, 72, 153, 0.4)', color: '#f472b6' }}
              >
                <Sparkles size={16} /> 30s Setup Matcher
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Hardware Configurator Modal */}
      {showConfigurator && (
        <HardwareConfiguratorModal
          onClose={() => setShowConfigurator(false)}
          allProducts={featuredProducts}
        />
      )}
    </div>
  );
};

export default HomePage;

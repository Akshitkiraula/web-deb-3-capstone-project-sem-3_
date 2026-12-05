import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  SlidersHorizontal,
  Laptop,
  Headphones,
  Watch,
  Gamepad2
} from 'lucide-react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import HardwareConfiguratorModal from '../components/HardwareConfiguratorModal';
import { HARDWARE_FALLBACK_IMAGE } from '../utils/imageFallback';

const HomePage = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showConfigurator, setShowConfigurator] = useState(false);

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
    if (catName.includes('Audio') || catName.includes('Electronics')) {
      return <Headphones size={20} strokeWidth={1.8} />;
    }
    if (catName.includes('Wearables')) return <Watch size={20} strokeWidth={1.8} />;
    if (catName.includes('Laptops')) return <Laptop size={20} strokeWidth={1.8} />;
    return <Gamepad2 size={20} strokeWidth={1.8} />;
  };

  return (
    <div className="animate-fade-in">
      {/* Editorial Asymmetric Hero */}
      <section
        style={{
          padding: '52px 0 60px',
          borderBottom: '1px solid var(--border-subtle)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '-120px',
            right: '6%',
            width: '480px',
            height: '480px',
            background: 'radial-gradient(circle, rgba(255,92,40,0.16) 0%, rgba(34,211,238,0.06) 45%, transparent 72%)',
            pointerEvents: 'none',
            filter: 'blur(12px)'
          }}
        />
        <div className="container" style={{ position: 'relative' }}>
          <div className="hero-grid">
            <div>
              <div className="section-kicker section-kicker-signal" style={{ marginBottom: '18px' }}>
                <span
                  className="pulse-dot"
                  style={{
                    width: '7px',
                    height: '7px',
                    borderRadius: '50%',
                    background: 'var(--accent-signal)',
                    boxShadow: '0 0 10px var(--accent-signal)'
                  }}
                />
                2026 Studio Hardware Release
              </div>

              <h1
                style={{
                  fontSize: 'clamp(2.4rem, 4.9vw, 4rem)',
                  fontWeight: 700,
                  lineHeight: 1.05,
                  letterSpacing: '-0.035em',
                  color: 'var(--text-primary)',
                  marginBottom: '20px'
                }}
              >
                Precision hardware for{' '}
                <span
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontStyle: 'italic',
                    fontWeight: 400,
                    fontSize: '1.08em',
                    color: 'var(--accent-signal)'
                  }}
                >
                  focused
                </span>{' '}
                work &amp; sound.
              </h1>

              <p
                style={{
                  fontSize: '1.02rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.65,
                  marginBottom: '28px',
                  maxWidth: '520px'
                }}
              >
                Reference wireless headphones, titanium smartwatches, creator workstations, and low-latency peripherals stocked and calibrated in Bengaluru.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <Link to="/shop" className="btn btn-primary btn-lg">
                  Browse Catalog <ArrowRight size={17} />
                </Link>
                <button
                  onClick={() => setShowConfigurator(true)}
                  className="btn btn-secondary btn-lg"
                >
                  <SlidersHorizontal size={16} color="var(--accent-cyan)" /> Setup Finder
                </button>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: '16px',
                  marginTop: '38px',
                  paddingTop: '24px',
                  borderTop: '1px solid var(--border-subtle)',
                  maxWidth: '520px'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.94rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    2-Year Warranty
                  </div>
                  <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '3px' }}>
                    Direct brand cover
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '0.94rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    24h Dispatch
                  </div>
                  <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '3px' }}>
                    Insured air freight
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '0.94rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    GST Billing
                  </div>
                  <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '3px' }}>
                    Instant tax invoice
                  </div>
                </div>
              </div>
            </div>

            {/* Flagship Obsidian Showcase Frame */}
            <div
              className="surface-card"
              style={{
                padding: '14px',
                background: 'linear-gradient(160deg, rgba(31,36,51,0.92) 0%, rgba(17,19,27,0.98) 100%)',
                border: '1px solid var(--border-strong)',
                boxShadow: '0 24px 60px rgba(0, 0, 0, 0.65), 0 0 40px rgba(255, 92, 40, 0.1)'
              }}
            >
              <div
                className="studio-vignette"
                style={{
                  borderRadius: 'var(--radius-sm)',
                  overflow: 'hidden',
                  backgroundColor: 'var(--bg-secondary)',
                  height: '370px',
                  position: 'relative',
                  border: '1px solid var(--border-subtle)'
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80"
                  alt="AeroPulse Wireless Studio Pro"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = HARDWARE_FALLBACK_IMAGE;
                  }}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.92 }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, rgba(9,10,14,0.35) 0%, transparent 45%, rgba(9,10,14,0.8) 100%)',
                    pointerEvents: 'none'
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    top: '14px',
                    left: '14px',
                    right: '14px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '8px',
                    flexWrap: 'wrap'
                  }}
                >
                  <span
                    className="mono"
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 600,
                      padding: '4px 9px',
                      borderRadius: 'var(--radius-xs)',
                      background: 'rgba(9,10,14,0.82)',
                      border: '1px solid var(--border-strong)',
                      color: 'var(--accent-cyan)',
                      letterSpacing: '0.08em'
                    }}
                  >
                    01 // FLAGSHIP ACOUSTIC
                  </span>
                  <span
                    className="mono"
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      padding: '4px 9px',
                      borderRadius: 'var(--radius-xs)',
                      background: 'rgba(9, 10, 14, 0.9)',
                      backdropFilter: 'blur(8px)',
                      border: '1px solid rgba(16, 185, 129, 0.5)',
                      color: '#34d399',
                      letterSpacing: '0.07em',
                      textTransform: 'uppercase'
                    }}
                  >
                    ● IN STOCK
                  </span>
                </div>

                {/* Floating Spec Pills */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '14px',
                    left: '14px',
                    right: '14px',
                    display: 'flex',
                    gap: '6px',
                    flexWrap: 'wrap'
                  }}
                >
                  {['45MM NEODYMIUM', '45H ANC', 'USB-C LOSSLESS'].map((spec) => (
                    <span
                      key={spec}
                      className="pill-tag"
                      style={{
                        background: 'rgba(9, 10, 14, 0.78)',
                        backdropFilter: 'blur(8px)',
                        color: 'var(--text-primary)'
                      }}
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              <div
                style={{
                  padding: '16px 6px 4px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12px',
                  flexWrap: 'wrap'
                }}
              >
                <div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.68rem',
                      color: 'var(--text-muted)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.07em'
                    }}
                  >
                    Reference Studio Monitoring
                  </div>
                  <div style={{ fontSize: '1.08rem', fontWeight: 700, marginTop: '2px' }}>
                    AeroPulse Wireless Studio Pro
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span className="mono" style={{ fontSize: '1.12rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    ₹18,999
                  </span>
                  <Link to="/product/6601b1b2c3d4e5f6a7b8c901" className="btn btn-primary btn-sm">
                    View <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Authorized Brands Bar */}
      <section
        style={{
          padding: '20px 0',
          borderBottom: '1px solid var(--border-subtle)',
          background: 'var(--bg-secondary)'
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '20px',
              flexWrap: 'wrap'
            }}
          >
            <span
              className="mono"
              style={{
                fontSize: '0.7rem',
                color: 'var(--accent-cyan)',
                textTransform: 'uppercase',
                letterSpacing: '0.1em'
              }}
            >
              Authorized Partners //
            </span>
            {['APPLE', 'SONY', 'RAZER', 'LOGITECH', 'ASUS ROG', 'CORSAIR', 'SENNHEISER'].map((brand) => (
              <span
                key={brand}
                className="mono"
                style={{
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  color: 'var(--text-secondary)',
                  letterSpacing: '0.1em'
                }}
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section style={{ padding: '56px 0 36px' }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: '12px',
              marginBottom: '24px'
            }}
          >
            <div>
              <div className="section-kicker" style={{ marginBottom: '6px' }}>
                01 // Departments
              </div>
              <h2 style={{ fontSize: '1.7rem', fontWeight: 700, letterSpacing: '-0.025em' }}>
                Shop by Category
              </h2>
            </div>
            <Link
              to="/shop"
              style={{
                color: 'var(--text-primary)',
                fontWeight: 600,
                fontSize: '0.88rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                borderBottom: '1px solid var(--accent-signal)',
                paddingBottom: '2px'
              }}
            >
              View all categories <ArrowRight size={14} />
            </Link>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '16px'
            }}
          >
            {categories.map((cat, idx) => (
              <Link
                key={cat._id || cat.name}
                to={`/shop?category=${encodeURIComponent(cat.name)}`}
                className="surface-card surface-card-interactive"
                style={{
                  padding: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                  position: 'relative'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-secondary)',
                      border: '1px solid var(--border-strong)',
                      color: 'var(--accent-signal)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}
                  >
                    {getCatIcon(cat.name)}
                  </div>
                  <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', letterSpacing: '0.08em' }}>
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '4px' }}>
                    {cat.name}
                  </h3>
                  <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--accent-cyan)' }}>
                    {cat.itemCount ? `${cat.itemCount} products` : 'Explore range'} →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Hardware Grid */}
      <section style={{ padding: '28px 0 64px' }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: '12px',
              marginBottom: '24px'
            }}
          >
            <div>
              <div className="section-kicker section-kicker-signal" style={{ marginBottom: '6px' }}>
                02 // Curated Selection
              </div>
              <h2 style={{ fontSize: '1.7rem', fontWeight: 700, letterSpacing: '-0.025em' }}>
                Featured Hardware
              </h2>
            </div>
            <Link
              to="/shop"
              style={{
                color: 'var(--text-primary)',
                fontWeight: 600,
                fontSize: '0.88rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                borderBottom: '1px solid var(--accent-signal)',
                paddingBottom: '2px'
              }}
            >
              Browse complete catalog <ArrowRight size={14} />
            </Link>
          </div>

          {loading ? (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
                gap: '20px'
              }}
            >
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="surface-card" style={{ overflow: 'hidden', padding: '16px' }}>
                  <div className="skeleton" style={{ height: '200px', marginBottom: '14px' }} />
                  <div className="skeleton" style={{ height: '14px', width: '40%', marginBottom: '10px' }} />
                  <div className="skeleton" style={{ height: '20px', width: '85%', marginBottom: '16px' }} />
                  <div className="skeleton" style={{ height: '32px', width: '100%' }} />
                </div>
              ))}
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
                gap: '20px'
              }}
            >
              {featuredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Limited Allocation Drop Editorial Spotlight */}
      <section style={{ padding: '0 0 64px' }}>
        <div className="container">
          <div
            className="surface-card studio-grid-bg"
            style={{
              padding: '38px',
              borderRadius: 'var(--radius-lg)',
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-strong)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: '36px',
              alignItems: 'center',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <div>
              <span className="badge badge-signal" style={{ marginBottom: '14px' }}>
                03 // Limited Allocation Drop
              </span>

              <h2
                style={{
                  fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.025em',
                  lineHeight: 1.15,
                  marginBottom: '12px'
                }}
              >
                Apex 34&quot; Curved QD-OLED 240Hz Display
              </h2>

              <p
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.94rem',
                  lineHeight: 1.6,
                  marginBottom: '24px',
                  maxWidth: '480px'
                }}
              >
                3440×1440 ultrawide QD-OLED panel with 0.03ms pixel response, True Black 400 HDR certification, and factory-calibrated sRGB/DCI-P3 accuracy.
              </p>

              {/* Glowing Tabular Countdown */}
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '26px' }}>
                {[
                  { label: 'HRS', val: timeLeft.hours },
                  { label: 'MIN', val: timeLeft.minutes },
                  { label: 'SEC', val: timeLeft.seconds }
                ].map((unit, idx) => (
                  <React.Fragment key={unit.label}>
                    <div
                      style={{
                        background: 'var(--bg-primary)',
                        border: '1px solid rgba(255, 92, 40, 0.35)',
                        borderRadius: 'var(--radius-sm)',
                        padding: '10px 14px',
                        minWidth: '64px',
                        textAlign: 'center',
                        boxShadow: '0 0 18px rgba(255, 92, 40, 0.12)'
                      }}
                    >
                      <div className="mono" style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                        {String(unit.val).padStart(2, '0')}
                      </div>
                      <div className="mono" style={{ fontSize: '0.62rem', color: 'var(--accent-cyan)', letterSpacing: '0.08em' }}>
                        {unit.label}
                      </div>
                    </div>
                    {idx < 2 && (
                      <span className="mono" style={{ color: 'var(--accent-signal)', fontWeight: 700 }}>
                        :
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '18px' }}>
                <div>
                  <span className="mono" style={{ fontSize: '1.65rem', fontWeight: 700 }}>
                    ₹64,999
                  </span>
                  <span
                    className="mono"
                    style={{
                      fontSize: '0.95rem',
                      color: 'var(--text-muted)',
                      textDecoration: 'line-through',
                      marginLeft: '10px'
                    }}
                  >
                    ₹79,999
                  </span>
                </div>
                <Link to="/product/6601b1b2c3d4e5f6a7b8c907" className="btn btn-primary">
                  View Monitor <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div
              className="studio-vignette"
              style={{
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                height: '305px',
                border: '1px solid var(--border-strong)',
                position: 'relative'
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=900&q=80"
                alt="Apex 34 Curved OLED Monitor"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = HARDWARE_FALLBACK_IMAGE;
                }}
                style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.92) contrast(1.05)' }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(135deg, rgba(9,10,14,0.28) 0%, transparent 50%, rgba(9,10,14,0.55) 100%)',
                  pointerEvents: 'none'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Setup Finder Callout */}
      <section style={{ padding: '0 0 40px' }}>
        <div className="container">
          <div
            className="surface-card"
            style={{
              padding: '34px 36px',
              borderRadius: 'var(--radius-lg)',
              background: 'linear-gradient(125deg, var(--bg-surface) 0%, rgba(34,211,238,0.06) 55%, rgba(255,92,40,0.08) 100%)',
              border: '1px solid var(--border-strong)',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '24px'
            }}
          >
            <div style={{ maxWidth: '600px' }}>
              <div className="section-kicker" style={{ marginBottom: '6px' }}>
                04 // Guided Hardware Selection
              </div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '8px' }}>
                Building a new workstation or studio rig?
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.6 }}>
                Answer two quick questions about your primary workload and budget to get a tailored pairing from our in-stock catalog.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button onClick={() => setShowConfigurator(true)} className="btn btn-primary btn-lg">
                <SlidersHorizontal size={16} /> Launch Setup Finder
              </button>
              <Link to="/shop" className="btn btn-secondary btn-lg">
                Explore All
              </Link>
            </div>
          </div>
        </div>
      </section>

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

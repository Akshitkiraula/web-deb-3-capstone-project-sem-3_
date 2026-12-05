import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  SlidersHorizontal,
  RotateCcw,
  Search,
  LayoutGrid,
  List,
  ShoppingBag,
  Heart,
  ChevronDown,
  ChevronUp,
  X
} from 'lucide-react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import Rating from '../components/Rating';
import { useCart } from '../context/CartContext';
import { useNotification } from '../context/NotificationContext';
import HardwareConfiguratorModal from '../components/HardwareConfiguratorModal';
import { HARDWARE_FALLBACK_IMAGE } from '../utils/imageFallback';

const availableBrands = [
  'AeroPulse',
  'Omni',
  'CyberSys',
  'VortexTech',
  'Lumio',
  'ApexVision',
  'NeuralTech',
  'StreamPro'
];

const CatalogPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const { showToast } = useNotification();

  const [keyword, setKeyword] = useState(searchParams.get('keyword') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [showConfigurator, setShowConfigurator] = useState(false);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    setKeyword(searchParams.get('keyword') || '');
    setSelectedCategory(searchParams.get('category') || 'all');
  }, [searchParams]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get('/products/categories/all');
        setCategories(res.data.data || []);
      } catch (err) {
        console.error('Failed to load categories', err);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (keyword) params.append('keyword', keyword);
        if (selectedCategory && selectedCategory !== 'all') params.append('category', selectedCategory);
        if (minPrice) params.append('minPrice', minPrice);
        if (maxPrice) params.append('maxPrice', maxPrice);
        if (sortBy) params.append('sort', sortBy);

        const res = await api.get(`/products?${params.toString()}`);
        setProducts(res.data.data || []);
      } catch (err) {
        console.error('Failed to fetch catalog', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [keyword, selectedCategory, minPrice, maxPrice, sortBy]);

  const handleResetFilters = () => {
    setKeyword('');
    setSelectedCategory('all');
    setSelectedBrand('all');
    setInStockOnly(false);
    setMinPrice('');
    setMaxPrice('');
    setSortBy('newest');
    setSearchParams({});
  };

  const displayedProducts = products.filter((p) => {
    if (selectedBrand !== 'all' && p.brand !== selectedBrand) return false;
    if (inStockOnly && p.stock <= 0) return false;
    return true;
  });

  const activeChips = [];
  if (keyword) activeChips.push({ key: 'keyword', label: `Search: "${keyword}"`, clear: () => setKeyword('') });
  if (selectedCategory !== 'all') activeChips.push({ key: 'category', label: selectedCategory, clear: () => setSelectedCategory('all') });
  if (selectedBrand !== 'all') activeChips.push({ key: 'brand', label: `Brand: ${selectedBrand}`, clear: () => setSelectedBrand('all') });
  if (minPrice) activeChips.push({ key: 'min', label: `Min ₹${Number(minPrice).toLocaleString('en-IN')}`, clear: () => setMinPrice('') });
  if (maxPrice) activeChips.push({ key: 'max', label: `Max ₹${Number(maxPrice).toLocaleString('en-IN')}`, clear: () => setMaxPrice('') });
  if (inStockOnly) activeChips.push({ key: 'stock', label: 'In-Stock Only', clear: () => setInStockOnly(false) });

  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px 64px' }}>
      {/* Page Header */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '16px',
          paddingBottom: '24px',
          marginBottom: '28px',
          borderBottom: '1px solid var(--border-subtle)'
        }}
      >
        <div>
          <div className="section-kicker" style={{ marginBottom: '6px' }}>
            Hardware Index
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: 700, letterSpacing: '-0.03em' }}>
            {selectedCategory !== 'all' ? selectedCategory : 'All Hardware'}
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginTop: '4px' }}>
            Verified stock ready for dispatch from our Bengaluru warehouse.
          </p>
        </div>

        <button
          onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
          className="btn btn-secondary btn-sm nav-mobile-toggle"
          style={{ gap: '6px' }}
        >
          <SlidersHorizontal size={14} />
          Filters {activeChips.length > 0 ? `(${activeChips.length})` : ''}
          {mobileFiltersOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
      </div>

      <div className="catalog-layout">
        {/* Filters Sidebar */}
        <aside
          className={`surface-card catalog-sidebar ${mobileFiltersOpen ? 'open' : ''}`}
          style={{
            padding: '22px',
            position: 'sticky',
            top: '116px'
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '18px',
              paddingBottom: '12px',
              borderBottom: '1px solid var(--border-subtle)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, fontSize: '0.92rem' }}>
              <SlidersHorizontal size={16} color="var(--accent-cyan)" /> Filters
            </div>
            <button
              onClick={handleResetFilters}
              style={{
                color: 'var(--text-muted)',
                fontSize: '0.78rem',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              <RotateCcw size={12} /> Reset
            </button>
          </div>

          {/* Search */}
          <div className="form-group">
            <label className="form-label">Search</label>
            <div style={{ position: 'relative' }}>
              <Search
                size={15}
                style={{
                  position: 'absolute',
                  left: '11px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)'
                }}
              />
              <input
                type="text"
                placeholder="Model or spec..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className="form-input"
                style={{ paddingLeft: '34px', fontSize: '0.86rem' }}
              />
            </div>
          </div>

          {/* Category */}
          <div className="form-group" style={{ marginTop: '20px' }}>
            <label className="form-label">Department</label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '6px' }}>
              <button
                onClick={() => setSelectedCategory('all')}
                style={{
                  textAlign: 'left',
                  padding: '8px 10px',
                  borderRadius: 'var(--radius-xs)',
                  background: selectedCategory === 'all' ? 'var(--accent-signal-soft)' : 'transparent',
                  border: selectedCategory === 'all' ? '1px solid rgba(255,92,40,0.35)' : '1px solid transparent',
                  color: selectedCategory === 'all' ? 'var(--text-primary)' : 'var(--text-secondary)',
                  fontWeight: selectedCategory === 'all' ? 600 : 400,
                  fontSize: '0.86rem'
                }}
              >
                All Categories
              </button>
              {categories.map((c) => {
                const active = selectedCategory === c.name;
                return (
                  <button
                    key={c._id || c.name}
                    onClick={() => setSelectedCategory(c.name)}
                    style={{
                      textAlign: 'left',
                      padding: '8px 10px',
                      borderRadius: 'var(--radius-xs)',
                      background: active ? 'var(--accent-signal-soft)' : 'transparent',
                      border: active ? '1px solid rgba(255,92,40,0.35)' : '1px solid transparent',
                      color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                      fontWeight: active ? 600 : 400,
                      fontSize: '0.86rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}
                  >
                    <span>{c.name}</span>
                    {c.itemCount && (
                      <span className="mono" style={{ fontSize: '0.72rem', color: active ? 'var(--accent-signal)' : 'var(--text-muted)' }}>
                        {c.itemCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price Range */}
          <div className="form-group" style={{ marginTop: '20px' }}>
            <label className="form-label">Price Range (₹)</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '6px' }}>
              <input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="form-input mono"
                style={{ fontSize: '0.85rem' }}
              />
              <input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="form-input mono"
                style={{ fontSize: '0.85rem' }}
              />
            </div>
          </div>

          {/* Brands */}
          <div className="form-group" style={{ marginTop: '20px' }}>
            <label className="form-label">Brands</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '8px' }}>
              <button
                onClick={() => setSelectedBrand('all')}
                style={{
                  padding: '4px 10px',
                  borderRadius: 'var(--radius-xs)',
                  fontSize: '0.74rem',
                  fontWeight: 600,
                  background: selectedBrand === 'all' ? 'var(--accent-signal)' : 'var(--bg-secondary)',
                  color: selectedBrand === 'all' ? '#fff' : 'var(--text-secondary)',
                  border: selectedBrand === 'all' ? '1px solid var(--accent-signal)' : '1px solid var(--border-subtle)'
                }}
              >
                All
              </button>
              {availableBrands.map((b) => {
                const active = selectedBrand === b;
                return (
                  <button
                    key={b}
                    onClick={() => setSelectedBrand(b)}
                    style={{
                      padding: '4px 10px',
                      borderRadius: 'var(--radius-xs)',
                      fontSize: '0.74rem',
                      fontWeight: 500,
                      background: active ? 'var(--accent-signal)' : 'var(--bg-secondary)',
                      color: active ? '#fff' : 'var(--text-secondary)',
                      border: active ? '1px solid var(--accent-signal)' : '1px solid var(--border-subtle)'
                    }}
                  >
                    {b}
                  </button>
                );
              })}
            </div>
          </div>

          {/* In-Stock Toggle */}
          <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid var(--border-subtle)' }}>
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                cursor: 'pointer',
                fontSize: '0.85rem',
                fontWeight: 500
              }}
            >
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                style={{ width: '15px', height: '15px', accentColor: 'var(--accent-signal)', cursor: 'pointer' }}
              />
              <span>In-stock items only</span>
            </label>
          </div>
        </aside>

        {/* Main Products Column */}
        <div>
          {/* Setup Matcher Strip */}
          <div
            className="surface-card"
            style={{
              marginBottom: '18px',
              padding: '16px 20px',
              background: 'linear-gradient(110deg, var(--bg-surface) 0%, rgba(34,211,238,0.06) 100%)',
              border: '1px solid var(--border-strong)',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '12px'
            }}
          >
            <div>
              <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.92rem' }}>
                Unsure which specs fit your workflow?
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Use our two-step Setup Finder to narrow down the right hardware.
              </div>
            </div>
            <button onClick={() => setShowConfigurator(true)} className="btn btn-primary btn-sm">
              <SlidersHorizontal size={14} /> Open Setup Finder
            </button>
          </div>

          {/* Active Filter Chips */}
          {activeChips.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px', alignItems: 'center' }}>
              <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Active:
              </span>
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  onClick={chip.clear}
                  className="pill-tag"
                  style={{
                    background: 'var(--accent-cyan-soft)',
                    borderColor: 'rgba(34, 211, 238, 0.35)',
                    color: 'var(--accent-cyan)'
                  }}
                >
                  {chip.label} <X size={12} />
                </button>
              ))}
              <button
                onClick={handleResetFilters}
                className="mono"
                style={{ fontSize: '0.72rem', color: 'var(--accent-signal)', marginLeft: '4px' }}
              >
                Clear all
              </button>
            </div>
          )}

          {/* Sort & View Bar */}
          <div
            className="surface-card"
            style={{
              padding: '12px 18px',
              marginBottom: '20px',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '14px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                Showing <strong className="mono" style={{ color: 'var(--text-primary)' }}>{displayedProducts.length}</strong> items
              </span>

              <div
                style={{
                  display: 'flex',
                  background: 'var(--bg-secondary)',
                  borderRadius: 'var(--radius-xs)',
                  padding: '2px',
                  border: '1px solid var(--border-subtle)'
                }}
              >
                <button
                  onClick={() => setViewMode('grid')}
                  style={{
                    background: viewMode === 'grid' ? 'var(--bg-elevated)' : 'transparent',
                    color: viewMode === 'grid' ? 'var(--accent-signal)' : 'var(--text-muted)',
                    borderRadius: '3px',
                    padding: '5px 8px',
                    display: 'flex',
                    alignItems: 'center'
                  }}
                  title="Grid View"
                  aria-label="Grid View"
                >
                  <LayoutGrid size={14} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  style={{
                    background: viewMode === 'list' ? 'var(--bg-elevated)' : 'transparent',
                    color: viewMode === 'list' ? 'var(--accent-signal)' : 'var(--text-muted)',
                    borderRadius: '3px',
                    padding: '5px 8px',
                    display: 'flex',
                    alignItems: 'center'
                  }}
                  title="List View"
                  aria-label="List View"
                >
                  <List size={14} />
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="form-select"
                style={{ width: 'auto', padding: '6px 12px', fontSize: '0.84rem' }}
              >
                <option value="newest">Latest Arrivals</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="popular">Most Popular</option>
              </select>
            </div>
          </div>

          {/* Results */}
          {loading ? (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                gap: '20px'
              }}
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="surface-card" style={{ overflow: 'hidden', padding: '16px' }}>
                  <div className="skeleton" style={{ height: '190px', marginBottom: '14px' }} />
                  <div className="skeleton" style={{ height: '14px', width: '40%', marginBottom: '10px' }} />
                  <div className="skeleton" style={{ height: '20px', width: '85%', marginBottom: '16px' }} />
                  <div className="skeleton" style={{ height: '32px', width: '100%' }} />
                </div>
              ))}
            </div>
          ) : displayedProducts.length === 0 ? (
            <div
              className="surface-card"
              style={{ textAlign: 'center', padding: '64px 24px' }}
            >
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '8px' }}>
                No matching hardware found
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '20px' }}>
                Adjust your keyword, price ceiling, or category selection.
              </p>
              <button onClick={handleResetFilters} className="btn btn-secondary">
                Reset All Filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                gap: '20px'
              }}
            >
              {displayedProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {displayedProducts.map((product) => (
                <div
                  key={product._id}
                  className="surface-card surface-card-interactive catalog-list-card"
                >
                  <Link to={`/product/${product._id}`}>
                    <div
                      className="catalog-list-thumb studio-vignette"
                      style={{
                        borderRadius: 'var(--radius-sm)',
                        overflow: 'hidden',
                        backgroundColor: 'var(--bg-secondary)',
                        border: '1px solid var(--border-subtle)'
                      }}
                    >
                      <img
                        src={product.images?.[0] || HARDWARE_FALLBACK_IMAGE}
                        alt={product.name}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = HARDWARE_FALLBACK_IMAGE;
                        }}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                  </Link>

                  <div style={{ minWidth: 0 }}>
                    <span
                      className="mono"
                      style={{
                        fontSize: '0.7rem',
                        color: 'var(--accent-cyan)',
                        textTransform: 'uppercase'
                      }}
                    >
                      {product.brand || 'Nexus'} · {product.category}
                    </span>
                    <Link to={`/product/${product._id}`}>
                      <h3 style={{ fontSize: '1.08rem', fontWeight: 700, margin: '4px 0 6px' }}>
                        {product.name}
                      </h3>
                    </Link>
                    <p
                      style={{
                        fontSize: '0.84rem',
                        color: 'var(--text-secondary)',
                        marginBottom: '8px',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                      }}
                    >
                      {product.description}
                    </p>
                    <Rating value={product.rating} text={`(${product.numReviews} reviews)`} size={13} />
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '10px' }}>
                    <div className="mono" style={{ fontSize: '1.22rem', fontWeight: 700 }}>
                      ₹{product.price.toLocaleString('en-IN')}
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        onClick={() => {
                          toggleWishlist(product);
                          showToast(
                            isInWishlist(product._id) ? 'Removed from wishlist' : 'Saved to wishlist',
                            product.name,
                            isInWishlist(product._id) ? 'info' : 'success'
                          );
                        }}
                        className="btn btn-secondary btn-sm"
                        title="Wishlist"
                      >
                        <Heart
                          size={14}
                          fill={isInWishlist(product._id) ? 'var(--accent-signal)' : 'none'}
                          color={isInWishlist(product._id) ? 'var(--accent-signal)' : 'currentColor'}
                        />
                      </button>
                      <button
                        onClick={() => {
                          addToCart(product, 1);
                          showToast('Added to bag', product.name, 'success');
                        }}
                        className="btn btn-primary btn-sm"
                        disabled={product.stock <= 0}
                      >
                        <ShoppingBag size={14} /> Add
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {showConfigurator && (
        <HardwareConfiguratorModal
          onClose={() => setShowConfigurator(false)}
          allProducts={products}
        />
      )}
    </div>
  );
};

export default CatalogPage;

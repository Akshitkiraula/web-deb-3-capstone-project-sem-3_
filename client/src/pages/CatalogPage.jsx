import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Filter, SlidersHorizontal, RotateCcw, Search, LayoutGrid,
  List, ShoppingBag, Heart, Star, Sparkles, CheckCircle2
} from 'lucide-react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import Rating from '../components/Rating';
import { useCart } from '../context/CartContext';
import HardwareConfiguratorModal from '../components/HardwareConfiguratorModal';

const availableBrands = [
  'AeroPulse', 'Omni', 'CyberSys', 'VortexTech',
  'Lumio', 'ApexVision', 'NeuralTech', 'StreamPro'
];

const CatalogPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid');
  const { addToCart, toggleWishlist, isInWishlist } = useCart();

  // Filter States
  const [keyword, setKeyword] = useState(searchParams.get('keyword') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [showConfigurator, setShowConfigurator] = useState(false);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('newest');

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

  return (
    <div className="container" style={{ padding: '40px 24px' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '8px' }}>
          Explore Products
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Browse our curated catalog of elite hardware with real-time stock and instant filtering.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '32px', alignItems: 'flex-start' }}>
        {/* Filters Sidebar */}
        <aside
          className="glass-card"
          style={{
            padding: '24px',
            position: 'sticky',
            top: '90px'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', paddingBottom: '12px', borderBottom: '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700 }}>
              <SlidersHorizontal size={18} color="var(--accent-primary)" /> Filters
            </div>
            <button
              onClick={handleResetFilters}
              style={{
                background: 'transparent',
                color: 'var(--text-muted)',
                fontSize: '0.8rem',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                cursor: 'pointer'
              }}
            >
              <RotateCcw size={13} /> Reset
            </button>
          </div>

          {/* Search within catalog */}
          <div className="form-group">
            <label className="form-label">Search Keywords</label>
            <div style={{ position: 'relative' }}>
              <Search size={16} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }} />
              <input
                type="text"
                placeholder="Product name or specs..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className="form-input"
                style={{ paddingLeft: '36px' }}
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="form-group" style={{ marginTop: '20px' }}>
            <label className="form-label">Categories</label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '6px' }}>
              <button
                onClick={() => setSelectedCategory('all')}
                style={{
                  textAlign: 'left',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  background: selectedCategory === 'all' ? 'rgba(99,102,241,0.2)' : 'transparent',
                  color: selectedCategory === 'all' ? '#a5b4fc' : 'var(--text-secondary)',
                  fontWeight: selectedCategory === 'all' ? 700 : 500,
                  fontSize: '0.9rem',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                All Categories
              </button>
              {categories.map((c) => (
                <button
                  key={c._id || c.name}
                  onClick={() => setSelectedCategory(c.name)}
                  style={{
                    textAlign: 'left',
                    padding: '8px 12px',
                    borderRadius: '6px',
                    background: selectedCategory === c.name ? 'rgba(99,102,241,0.2)' : 'transparent',
                    color: selectedCategory === c.name ? '#a5b4fc' : 'var(--text-secondary)',
                    fontWeight: selectedCategory === c.name ? 700 : 500,
                    fontSize: '0.9rem',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <span>{c.name}</span>
                  {c.itemCount && (
                    <span style={{ fontSize: '0.75rem', opacity: 0.7 }}>({c.itemCount})</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="form-group" style={{ marginTop: '24px' }}>
            <label className="form-label">Price Range (₹)</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '6px' }}>
              <input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="form-input"
              />
              <input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="form-input"
              />
            </div>
          </div>

          {/* Brand Filter */}
          <div className="form-group" style={{ marginTop: '24px' }}>
            <label className="form-label">Hardware Brands</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '8px' }}>
              <button
                onClick={() => setSelectedBrand('all')}
                style={{
                  padding: '4px 10px',
                  borderRadius: '16px',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  background: selectedBrand === 'all' ? 'var(--accent-primary)' : 'rgba(255,255,255,0.05)',
                  color: '#fff',
                  border: '1px solid var(--border-subtle)',
                  cursor: 'pointer'
                }}
              >
                All Brands
              </button>
              {availableBrands.map((b) => (
                <button
                  key={b}
                  onClick={() => setSelectedBrand(b)}
                  style={{
                    padding: '4px 10px',
                    borderRadius: '16px',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    background: selectedBrand === b ? 'var(--accent-primary)' : 'rgba(255,255,255,0.05)',
                    color: selectedBrand === b ? '#fff' : 'var(--text-secondary)',
                    border: '1px solid var(--border-subtle)',
                    cursor: 'pointer'
                  }}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>

          {/* In-Stock Filter Toggle */}
          <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid var(--border-subtle)' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '0.88rem', fontWeight: 600 }}>
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                style={{ width: '16px', height: '16px', accentColor: 'var(--accent-primary)', cursor: 'pointer' }}
              />
              <span>In-Stock Hardware Only</span>
            </label>
          </div>
        </aside>

        {/* Products Grid Section */}
        <div>
          {/* Hardware Configurator Promo Banner */}
          <div
            style={{
              marginBottom: '24px',
              padding: '16px 24px',
              borderRadius: 'var(--radius-md)',
              background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.18) 0%, rgba(236, 72, 153, 0.12) 100%)',
              border: '1px solid rgba(99, 102, 241, 0.35)',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '12px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: 'rgba(99, 102, 241, 0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent-primary)'
                }}
              >
                <Sparkles size={18} />
              </div>
              <div>
                <div style={{ fontWeight: 800, color: '#f8fafc', fontSize: '0.95rem' }}>
                  Not sure which hardware matches your workflow?
                </div>
                <div style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>
                  Take our 30-Second Hardware Matcher Quiz and get instant bundle discounts.
                </div>
              </div>
            </div>
            <button
              onClick={() => setShowConfigurator(true)}
              className="btn btn-primary btn-sm"
              style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              Launch Matcher <Sparkles size={14} />
            </button>
          </div>

          {/* Top Sort & Count Bar with View Mode Switcher */}
          <div
            className="glass-card"
            style={{
              padding: '16px 20px',
              marginBottom: '24px',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '16px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Showing <strong style={{ color: '#fff' }}>{displayedProducts.length}</strong> products
              </span>

              {/* Grid / List Mode Toggle */}
              <div style={{ display: 'flex', background: 'rgba(255,255,255,0.06)', borderRadius: '6px', padding: '2px' }}>
                <button
                  onClick={() => setViewMode('grid')}
                  style={{
                    background: viewMode === 'grid' ? 'var(--accent-primary)' : 'transparent',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '4px 8px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center'
                  }}
                  title="Grid View"
                >
                  <LayoutGrid size={15} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  style={{
                    background: viewMode === 'list' ? 'var(--accent-primary)' : 'transparent',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '4px 8px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center'
                  }}
                  title="List View"
                >
                  <List size={15} />
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="form-select"
                style={{ width: 'auto', padding: '6px 14px', fontSize: '0.85rem' }}
              >
                <option value="newest">Latest Arrivals</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="popular">Most Popular</option>
              </select>
            </div>
          </div>

          {/* Grid or Empty State */}
          {loading ? (
            <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--text-muted)' }}>
              Fetching matching products...
            </div>
          ) : displayedProducts.length === 0 ? (
            <div
              className="glass-card"
              style={{
                textAlign: 'center',
                padding: '60px 20px',
                borderRadius: 'var(--radius-md)'
              }}
            >
              <div style={{ fontSize: '42px', marginBottom: '14px' }}>🔍</div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '8px' }}>
                No matching hardware found
              </h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
                Try adjusting your search keywords, price limits or category filter.
              </p>
              <button onClick={handleResetFilters} className="btn btn-secondary">
                Reset All Filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '22px' }}>
              {displayedProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            /* Sleek List View */
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {displayedProducts.map((product) => (
                <div
                  key={product._id}
                  className="glass-card"
                  style={{
                    padding: '20px',
                    display: 'grid',
                    gridTemplateColumns: '160px 1fr auto',
                    gap: '24px',
                    alignItems: 'center'
                  }}
                >
                  <Link to={`/product/${product._id}`}>
                    <div style={{ width: '160px', height: '120px', borderRadius: '8px', overflow: 'hidden', background: '#0d131f' }}>
                      <img src={product.images?.[0]} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  </Link>

                  <div>
                    <span style={{ fontSize: '0.75rem', color: '#a5b4fc', textTransform: 'uppercase', fontWeight: 700 }}>
                      {product.category}
                    </span>
                    <Link to={`/product/${product._id}`}>
                      <h3 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '4px 0 6px', color: '#f8fafc' }}>
                        {product.name}
                      </h3>
                    </Link>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '8px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {product.description}
                    </p>
                    <Rating value={product.rating} text={`(${product.numReviews} reviews)`} size={13} />
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '12px' }}>
                    <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#f8fafc' }}>
                      ₹{product.price.toLocaleString('en-IN')}
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        onClick={() => toggleWishlist(product)}
                        className="btn btn-secondary btn-sm"
                        title="Wishlist"
                      >
                        <Heart size={14} fill={isInWishlist(product._id) ? '#ec4899' : 'none'} color={isInWishlist(product._id) ? '#ec4899' : 'currentColor'} />
                      </button>
                      <button
                        onClick={() => addToCart(product, 1)}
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

      {/* Hardware Configurator Modal */}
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

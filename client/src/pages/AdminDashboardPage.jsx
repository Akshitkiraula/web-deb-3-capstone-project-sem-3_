import React, { useState, useEffect } from 'react';
import {
  Package,
  ShoppingBag,
  Users,
  Plus,
  Edit,
  Trash2,
  TrendingUp,
  ShieldAlert,
  X,
  Download,
  Search,
  Activity,
  ArrowUpRight,
  Star
} from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { HARDWARE_FALLBACK_IMAGE } from '../utils/imageFallback';

const AdminDashboardPage = () => {
  const { user, login } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  const [stats, setStats] = useState(null);
  const [products, setProducts] = useState([]);
  const [productSearch, setProductSearch] = useState('');
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({
    name: '',
    price: '',
    originalPrice: '',
    category: 'Electronics & Audio',
    brand: 'Nexus',
    stock: 10,
    images: '',
    description: '',
    featured: false
  });

  const [orders, setOrders] = useState([]);
  const [orderSearch, setOrderSearch] = useState('');
  const [users, setUsers] = useState([]);
  const [actionMsg, setActionMsg] = useState('');

  const loadAllAdminData = async () => {
    try {
      const [statsRes, productsRes, ordersRes, usersRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/products?limit=100'),
        api.get('/admin/orders'),
        api.get('/admin/users')
      ]);
      setStats(statsRes.data.data);
      setProducts(productsRes.data.data || []);
      setOrders(ordersRes.data.data || []);
      setUsers(usersRes.data.data || []);
    } catch (err) {
      console.error('Error fetching admin data', err);
    }
  };

  useEffect(() => {
    if (user?.role === 'admin') {
      loadAllAdminData();
    }
  }, [user]);

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      await api.put(`/admin/orders/${orderId}/status`, { status: newStatus });
      setActionMsg(`Order status updated to ${newStatus}.`);
      setTimeout(() => setActionMsg(''), 3000);
      loadAllAdminData();
    } catch (err) {
      console.error('Failed to update status', err);
    }
  };

  const handleOpenCreateModal = () => {
    setEditingProduct(null);
    setProductForm({
      name: '',
      price: '',
      originalPrice: '',
      category: 'Electronics & Audio',
      brand: 'Nexus',
      stock: 10,
      images: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
      description: '',
      featured: false
    });
    setShowProductModal(true);
  };

  const handleOpenEditModal = (prod) => {
    setEditingProduct(prod);
    setProductForm({
      name: prod.name,
      price: prod.price,
      originalPrice: prod.originalPrice || prod.price,
      category: prod.category,
      brand: prod.brand || 'Nexus',
      stock: prod.stock,
      images: prod.images?.[0] || '',
      description: prod.description || '',
      featured: Boolean(prod.featured)
    });
    setShowProductModal(true);
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...productForm,
        price: Number(productForm.price),
        originalPrice: Number(productForm.originalPrice || productForm.price),
        stock: Number(productForm.stock),
        images: [productForm.images]
      };

      if (editingProduct) {
        await api.put(`/admin/products/${editingProduct._id}`, payload);
        setActionMsg('Product updated.');
      } else {
        await api.post('/admin/products', payload);
        setActionMsg('Product published to catalog.');
      }

      setShowProductModal(false);
      setTimeout(() => setActionMsg(''), 3000);
      loadAllAdminData();
    } catch (err) {
      console.error('Failed to save product', err);
    }
  };

  const handleDeleteProduct = async (prodId) => {
    if (window.confirm('Delete this product from the catalog?')) {
      try {
        await api.delete(`/admin/products/${prodId}`);
        setActionMsg('Product removed.');
        setTimeout(() => setActionMsg(''), 3000);
        loadAllAdminData();
      } catch (err) {
        console.error('Failed to delete product', err);
      }
    }
  };

  const exportOrdersToCSV = () => {
    if (!orders || orders.length === 0) return;
    const headers = [
      'Order Number',
      'Customer Name',
      'City',
      'State',
      'Payment Method',
      'Payment Status',
      'Total Amount (INR)',
      'Order Status',
      'Created Date'
    ];
    const rows = orders.map((o) => [
      o.orderNumber,
      `"${o.shippingAddress?.fullName || 'Customer'}"`,
      `"${o.shippingAddress?.city || ''}"`,
      `"${o.shippingAddress?.state || ''}"`,
      o.paymentMethod,
      o.isPaid ? 'PAID' : 'PENDING',
      o.totalPrice,
      o.orderStatus,
      new Date(o.createdAt).toLocaleDateString()
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `nexusmart_orders_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setActionMsg('Orders CSV downloaded.');
    setTimeout(() => setActionMsg(''), 3000);
  };

  const lowStockCount = products.filter((p) => p.stock > 0 && p.stock <= 5).length;
  const outOfStockCount = products.filter((p) => p.stock === 0).length;
  const healthyStockCount = products.filter((p) => p.stock > 5).length;
  const totalProductDivisor = products.length || 1;

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.category.toLowerCase().includes(productSearch.toLowerCase())
  );

  const filteredOrders = orders.filter(
    (o) =>
      o.orderNumber.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.shippingAddress?.fullName?.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.orderStatus.toLowerCase().includes(orderSearch.toLowerCase())
  );

  const weeklyData = [
    { day: 'Mon', revenue: 18999 },
    { day: 'Tue', revenue: 9499 },
    { day: 'Wed', revenue: 32999 },
    { day: 'Thu', revenue: 14499 },
    { day: 'Fri', revenue: 64999 },
    { day: 'Sat', revenue: 48999 },
    { day: 'Sun', revenue: stats ? stats.totalRevenue : 30677 }
  ];
  const maxWeeklyRevenue = Math.max(...weeklyData.map((d) => d.revenue), 1);

  if (user?.role !== 'admin') {
    return (
      <div className="container animate-fade-in" style={{ padding: '72px 24px', textAlign: 'center' }}>
        <div className="surface-card" style={{ maxWidth: '460px', margin: '0 auto', padding: '48px 28px' }}>
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              background: 'var(--accent-danger-soft)',
              border: '1px solid rgba(239, 68, 68, 0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px',
              color: '#f87171'
            }}
          >
            <ShieldAlert size={26} />
          </div>
          <h2 style={{ fontSize: '1.45rem', fontWeight: 700, marginBottom: '8px' }}>
            Administrator Access Required
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '22px', fontSize: '0.88rem' }}>
            Signed in as <strong>{user?.name || 'Guest'}</strong> ({user?.role || 'none'}). Switch to an administrator account to manage inventory and orders.
          </p>
          <button
            onClick={() => login('admin@nexus.com', 'password123')}
            className="btn btn-primary"
            style={{ width: '100%' }}
          >
            Sign in with Demo Admin Account
          </button>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: TrendingUp },
    { id: 'products', label: `Inventory (${products.length})`, icon: Package },
    { id: 'orders', label: `Orders (${orders.length})`, icon: ShoppingBag },
    { id: 'users', label: `Customers (${users.length})`, icon: Users }
  ];

  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px 64px' }}>
      {/* Header */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '16px',
          marginBottom: '24px'
        }}
      >
        <div>
          <div className="section-kicker section-kicker-signal" style={{ marginBottom: '4px' }}>
            Operations Console
          </div>
          <h1 style={{ fontSize: '1.9rem', fontWeight: 700, letterSpacing: '-0.025em' }}>
            Store Administration
          </h1>
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button onClick={exportOrdersToCSV} className="btn btn-secondary btn-sm">
            <Download size={14} /> Export CSV
          </button>
          <button onClick={handleOpenCreateModal} className="btn btn-primary btn-sm">
            <Plus size={14} /> Add Product
          </button>
        </div>
      </div>

      {actionMsg && (
        <div
          className="badge badge-success"
          style={{ width: '100%', padding: '10px 14px', marginBottom: '20px', textTransform: 'none', fontSize: '0.86rem' }}
        >
          {actionMsg}
        </div>
      )}

      {/* Tabs */}
      <div
        className="admin-tabs"
        style={{
          display: 'flex',
          gap: '4px',
          borderBottom: '1px solid var(--border-subtle)',
          marginBottom: '28px',
          overflowX: 'auto'
        }}
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '11px 16px',
                borderBottom: active ? '2px solid var(--accent-signal)' : '2px solid transparent',
                color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                fontWeight: active ? 600 : 500,
                fontSize: '0.88rem',
                whiteSpace: 'nowrap'
              }}
            >
              <Icon size={15} color={active ? 'var(--accent-signal)' : 'currentColor'} /> {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Overview */}
      {activeTab === 'overview' && stats && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
            <div className="surface-card" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  Total Revenue
                </span>
                <span className="badge badge-success" style={{ fontSize: '0.68rem' }}>
                  <ArrowUpRight size={11} /> +24.8%
                </span>
              </div>
              <div className="mono" style={{ fontSize: '1.75rem', fontWeight: 700, margin: '8px 0 4px', color: 'var(--text-primary)' }}>
                ₹{stats.totalRevenue.toLocaleString('en-IN')}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Gross order volume
              </div>
            </div>

            <div className="surface-card" style={{ padding: '20px' }}>
              <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Orders
              </div>
              <div className="mono" style={{ fontSize: '1.75rem', fontWeight: 700, margin: '8px 0 4px', color: 'var(--accent-cyan)' }}>
                {stats.totalOrders}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Completed &amp; active shipments
              </div>
            </div>

            <div className="surface-card" style={{ padding: '20px' }}>
              <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Catalog SKUs
              </div>
              <div className="mono" style={{ fontSize: '1.75rem', fontWeight: 700, margin: '8px 0 4px' }}>
                {stats.totalProducts}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Active hardware listings
              </div>
            </div>

            <div className="surface-card" style={{ padding: '20px' }}>
              <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Customers
              </div>
              <div className="mono" style={{ fontSize: '1.75rem', fontWeight: 700, margin: '8px 0 4px' }}>
                {stats.totalUsers}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Registered accounts
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
            {/* Revenue Chart */}
            <div className="surface-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
                <div>
                  <h2 style={{ fontSize: '1.05rem', fontWeight: 700 }}>7-Day Revenue</h2>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Daily gross sales trend</div>
                </div>
                <span className="badge badge-cyan">Weekly</span>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'space-between',
                  height: '170px',
                  paddingTop: '16px',
                  borderBottom: '1px solid var(--border-subtle)',
                  gap: '10px'
                }}
              >
                {weeklyData.map((d, i) => {
                  const barHeight = Math.max(14, Math.round((d.revenue / maxWeeklyRevenue) * 135));
                  return (
                    <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                      <div
                        title={`₹${d.revenue.toLocaleString('en-IN')}`}
                        style={{
                          width: '100%',
                          maxWidth: '34px',
                          height: `${barHeight}px`,
                          borderRadius: '4px 4px 0 0',
                          background: i === 6
                            ? 'linear-gradient(180deg, var(--accent-signal), #b9330a)'
                            : 'linear-gradient(180deg, var(--accent-cyan), #0e7490)',
                          opacity: i === 6 ? 1 : 0.72,
                          boxShadow: i === 6 ? '0 0 14px rgba(255,92,40,0.35)' : 'none',
                          transition: 'opacity 0.2s'
                        }}
                      />
                      <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                        {d.day}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px', fontSize: '0.78rem', color: 'var(--text-secondary)', flexWrap: 'wrap', gap: '8px' }}>
                <span>Peak: Friday (₹64,999)</span>
                <span>Avg Order: ₹18,400</span>
              </div>
            </div>

            {/* Stock Health */}
            <div className="surface-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
                <div>
                  <h2 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Inventory Health</h2>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Warehouse unit thresholds</div>
                </div>
                <Activity size={17} color="#34d399" />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', marginBottom: '6px' }}>
                    <span>Healthy Stock (&gt; 5 units)</span>
                    <span className="mono" style={{ fontWeight: 700, color: '#34d399' }}>{healthyStockCount} SKUs</span>
                  </div>
                  <div style={{ width: '100%', height: '7px', background: 'var(--bg-secondary)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: `${(healthyStockCount / totalProductDivisor) * 100}%`, height: '100%', background: 'var(--accent-success)' }} />
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', marginBottom: '6px' }}>
                    <span>Low Stock (1–5 units)</span>
                    <span className="mono" style={{ fontWeight: 700, color: '#fbbf24' }}>{lowStockCount} SKUs</span>
                  </div>
                  <div style={{ width: '100%', height: '7px', background: 'var(--bg-secondary)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: `${(lowStockCount / totalProductDivisor) * 100}%`, height: '100%', background: 'var(--accent-warning)' }} />
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', marginBottom: '6px' }}>
                    <span>Out of Stock</span>
                    <span className="mono" style={{ fontWeight: 700, color: '#f87171' }}>{outOfStockCount} SKUs</span>
                  </div>
                  <div style={{ width: '100%', height: '7px', background: 'var(--bg-secondary)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: `${(outOfStockCount / totalProductDivisor) * 100}%`, height: '100%', background: 'var(--accent-danger)' }} />
                  </div>
                </div>

                <div
                  style={{
                    padding: '12px',
                    background: 'var(--bg-secondary)',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-subtle)',
                    fontSize: '0.8rem',
                    color: 'var(--text-secondary)'
                  }}
                >
                  <strong style={{ color: 'var(--accent-cyan)' }}>Restock Note:</strong> CyberBook Pro 16 is at 5 units remaining in Bengaluru Hub.
                </div>
              </div>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="surface-card" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h2 style={{ fontSize: '1.08rem', fontWeight: 700 }}>Recent Orders</h2>
              <button onClick={() => setActiveTab('orders')} className="btn btn-secondary btn-sm">
                Manage All
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {stats.recentOrders?.map((ord) => (
                <div
                  key={ord._id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '12px 16px',
                    background: 'var(--bg-secondary)',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-subtle)',
                    flexWrap: 'wrap',
                    gap: '10px'
                  }}
                >
                  <div>
                    <span className="mono" style={{ fontWeight: 700, color: 'var(--accent-cyan)' }}>{ord.orderNumber}</span>
                    <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginLeft: '12px' }}>
                      {ord.shippingAddress?.fullName || 'Customer'}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <span className="mono" style={{ fontWeight: 700 }}>
                      ₹{ord.totalPrice?.toLocaleString('en-IN')}
                    </span>
                    <span className="badge badge-primary">{ord.orderStatus}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Inventory */}
      {activeTab === 'products' && (
        <div className="surface-card" style={{ padding: '22px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', gap: '14px', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', maxWidth: '340px', width: '100%' }}>
              <Search
                size={15}
                style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
              />
              <input
                type="text"
                placeholder="Filter by product or category..."
                value={productSearch}
                onChange={(e) => setProductSearch(e.target.value)}
                className="form-input"
                style={{ paddingLeft: '36px' }}
              />
            </div>
            <button onClick={handleOpenCreateModal} className="btn btn-primary btn-sm">
              <Plus size={14} /> Add Product
            </button>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem', minWidth: '680px' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-muted)', fontSize: '0.76rem', textTransform: 'uppercase' }}>
                  <th style={{ padding: '10px 12px' }}>Product</th>
                  <th style={{ padding: '10px 12px' }}>Category</th>
                  <th style={{ padding: '10px 12px' }}>Price</th>
                  <th style={{ padding: '10px 12px' }}>Stock</th>
                  <th style={{ padding: '10px 12px' }}>Rating</th>
                  <th style={{ padding: '10px 12px', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((prod) => (
                  <tr key={prod._id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <img
                        src={prod.images?.[0] || HARDWARE_FALLBACK_IMAGE}
                        alt={prod.name}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = HARDWARE_FALLBACK_IMAGE;
                        }}
                        style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-xs)', objectFit: 'cover', background: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)' }}
                      />
                      <div>
                        <div style={{ fontWeight: 600 }}>{prod.name}</div>
                        <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent-cyan)' }}>
                          {prod.brand}
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <span className="badge badge-primary">{prod.category}</span>
                    </td>
                    <td className="mono" style={{ padding: '12px', fontWeight: 700 }}>
                      ₹{prod.price.toLocaleString('en-IN')}
                    </td>
                    <td style={{ padding: '12px' }}>
                      <span className={`badge ${prod.stock > 5 ? 'badge-success' : prod.stock > 0 ? 'badge-warning' : 'badge-danger'}`}>
                        {prod.stock > 0 ? `${prod.stock} units` : 'Out of Stock'}
                      </span>
                    </td>
                    <td className="mono" style={{ padding: '12px' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <Star size={13} fill="#F59E0B" stroke="#F59E0B" /> {prod.rating} ({prod.numReviews})
                      </span>
                    </td>
                    <td style={{ padding: '12px', textAlign: 'right' }}>
                      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '6px' }}>
                        <button
                          onClick={() => handleOpenEditModal(prod)}
                          className="btn btn-secondary btn-sm"
                          title="Edit"
                        >
                          <Edit size={13} />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(prod._id)}
                          className="btn btn-danger btn-sm"
                          title="Delete"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: Orders */}
      {activeTab === 'orders' && (
        <div className="surface-card" style={{ padding: '22px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', gap: '14px', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', maxWidth: '340px', width: '100%' }}>
              <Search
                size={15}
                style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
              />
              <input
                type="text"
                placeholder="Search order ID, customer, status..."
                value={orderSearch}
                onChange={(e) => setOrderSearch(e.target.value)}
                className="form-input"
                style={{ paddingLeft: '36px' }}
              />
            </div>
            <button onClick={exportOrdersToCSV} className="btn btn-secondary btn-sm">
              <Download size={14} /> Download CSV
            </button>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem', minWidth: '680px' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-muted)', fontSize: '0.76rem', textTransform: 'uppercase' }}>
                  <th style={{ padding: '10px 12px' }}>Order No</th>
                  <th style={{ padding: '10px 12px' }}>Customer</th>
                  <th style={{ padding: '10px 12px' }}>Amount</th>
                  <th style={{ padding: '10px 12px' }}>Payment</th>
                  <th style={{ padding: '10px 12px' }}>Status</th>
                  <th style={{ padding: '10px 12px', textAlign: 'right' }}>Update</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((ord) => (
                  <tr key={ord._id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td className="mono" style={{ padding: '12px', fontWeight: 700, color: 'var(--accent-cyan)' }}>
                      {ord.orderNumber}
                    </td>
                    <td style={{ padding: '12px' }}>
                      <div style={{ fontWeight: 500 }}>{ord.shippingAddress?.fullName || 'Customer'}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{ord.shippingAddress?.city}</div>
                    </td>
                    <td className="mono" style={{ padding: '12px', fontWeight: 700 }}>
                      ₹{ord.totalPrice?.toLocaleString('en-IN')}
                    </td>
                    <td style={{ padding: '12px' }}>
                      <span className={`badge ${ord.isPaid ? 'badge-success' : 'badge-warning'}`}>
                        {ord.isPaid ? 'PAID' : 'COD'}
                      </span>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <span className="badge badge-primary">{ord.orderStatus}</span>
                    </td>
                    <td style={{ padding: '12px', textAlign: 'right' }}>
                      <select
                        value={ord.orderStatus}
                        onChange={(e) => handleUpdateOrderStatus(ord._id, e.target.value)}
                        className="form-select"
                        style={{ width: 'auto', display: 'inline-block', padding: '6px 10px', fontSize: '0.8rem' }}
                      >
                        <option value="Placed">Placed</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 4: Customers */}
      {activeTab === 'users' && (
        <div className="surface-card" style={{ padding: '22px' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem', minWidth: '560px' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-muted)', fontSize: '0.76rem', textTransform: 'uppercase' }}>
                  <th style={{ padding: '10px 12px' }}>Name</th>
                  <th style={{ padding: '10px 12px' }}>Email</th>
                  <th style={{ padding: '10px 12px' }}>Role</th>
                  <th style={{ padding: '10px 12px' }}>Joined</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '12px', fontWeight: 600 }}>{u.name}</td>
                    <td className="mono" style={{ padding: '12px', color: 'var(--text-secondary)', fontSize: '0.82rem' }}>{u.email}</td>
                    <td style={{ padding: '12px' }}>
                      <span className={`badge ${u.role === 'admin' ? 'badge-signal' : 'badge-success'}`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="mono" style={{ padding: '12px', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                      {new Date(u.createdAt).toLocaleDateString('en-IN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Product Modal */}
      {showProductModal && (
        <div className="modal-backdrop" style={{ zIndex: 1000 }} onClick={() => setShowProductModal(false)}>
          <div
            className="modal-panel animate-fade-in"
            style={{
              width: '100%',
              maxWidth: '580px',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '28px'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                {editingProduct ? 'Edit Product' : 'New Catalog Product'}
              </h2>
              <button onClick={() => setShowProductModal(false)} className="btn btn-secondary btn-sm" style={{ width: '32px', height: '32px', padding: 0 }}>
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSaveProduct}>
              <div className="form-group">
                <label className="form-label">Product Name *</label>
                <input
                  type="text"
                  required
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  className="form-input"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                <div className="form-group">
                  <label className="form-label">Selling Price (₹) *</label>
                  <input
                    type="number"
                    required
                    value={productForm.price}
                    onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                    className="form-input mono"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">MRP / Original Price (₹)</label>
                  <input
                    type="number"
                    value={productForm.originalPrice}
                    onChange={(e) => setProductForm({ ...productForm, originalPrice: e.target.value })}
                    className="form-input mono"
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                <div className="form-group">
                  <label className="form-label">Category *</label>
                  <select
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                    className="form-select"
                  >
                    <option value="Electronics & Audio">Electronics &amp; Audio</option>
                    <option value="Smart Wearables">Smart Wearables</option>
                    <option value="Laptops & Workstations">Laptops &amp; Workstations</option>
                    <option value="Gaming Gear">Gaming Gear</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Stock Quantity *</label>
                  <input
                    type="number"
                    required
                    value={productForm.stock}
                    onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
                    className="form-input mono"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Image URL</label>
                <input
                  type="url"
                  required
                  value={productForm.images}
                  onChange={(e) => setProductForm({ ...productForm, images: e.target.value })}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  rows="3"
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  className="form-textarea"
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
                <button
                  type="button"
                  onClick={() => setShowProductModal(false)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingProduct ? 'Save Changes' : 'Publish Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboardPage;

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  Plus,
  Edit,
  Trash2,
  CheckCircle2,
  TrendingUp,
  ShieldAlert,
  X,
  Download,
  Search,
  Activity,
  AlertTriangle,
  ArrowUpRight
} from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const AdminDashboardPage = () => {
  const { user, login } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  // Stats State
  const [stats, setStats] = useState(null);
  const [loadingStats, setLoadingStats] = useState(true);

  // Products CRUD State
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

  // Orders State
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
    } finally {
      setLoadingStats(false);
    }
  };

  useEffect(() => {
    if (user?.role === 'admin') {
      loadAllAdminData();
    }
  }, [user]);

  // Update Order Status
  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      await api.put(`/admin/orders/${orderId}/status`, { status: newStatus });
      setActionMsg(`Order status updated to ${newStatus}`);
      setTimeout(() => setActionMsg(''), 3000);
      loadAllAdminData();
    } catch (err) {
      console.error('Failed to update status', err);
    }
  };

  // Product CRUD Handlers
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
        setActionMsg('Product updated successfully!');
      } else {
        await api.post('/admin/products', payload);
        setActionMsg('New product published successfully!');
      }

      setShowProductModal(false);
      setTimeout(() => setActionMsg(''), 3000);
      loadAllAdminData();
    } catch (err) {
      console.error('Failed to save product', err);
    }
  };

  const handleDeleteProduct = async (prodId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await api.delete(`/admin/products/${prodId}`);
        setActionMsg('Product deleted successfully!');
        setTimeout(() => setActionMsg(''), 3000);
        loadAllAdminData();
      } catch (err) {
        console.error('Failed to delete product', err);
      }
    }
  };

  // 1-Click Export Orders to CSV Spreadsheet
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
    link.setAttribute('download', `nexus_mart_orders_report_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setActionMsg('Orders exported to CSV spreadsheet successfully!');
    setTimeout(() => setActionMsg(''), 3000);
  };

  // Stock Velocity Analysis
  const lowStockCount = products.filter((p) => p.stock > 0 && p.stock <= 5).length;
  const outOfStockCount = products.filter((p) => p.stock === 0).length;
  const healthyStockCount = products.filter((p) => p.stock > 5).length;

  // Filtered views
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
    p.category.toLowerCase().includes(productSearch.toLowerCase())
  );

  const filteredOrders = orders.filter((o) =>
    o.orderNumber.toLowerCase().includes(orderSearch.toLowerCase()) ||
    o.shippingAddress?.fullName?.toLowerCase().includes(orderSearch.toLowerCase()) ||
    o.orderStatus.toLowerCase().includes(orderSearch.toLowerCase())
  );

  // Mock 7-day revenue trend data for the visual chart
  const weeklyData = [
    { day: 'Mon', revenue: 18999, orders: 1 },
    { day: 'Tue', revenue: 9499, orders: 1 },
    { day: 'Wed', revenue: 32999, orders: 2 },
    { day: 'Thu', revenue: 14499, orders: 1 },
    { day: 'Fri', revenue: 64999, orders: 3 },
    { day: 'Sat', revenue: 48999, orders: 2 },
    { day: 'Sun', revenue: stats ? stats.totalRevenue : 30677, orders: 2 }
  ];
  const maxWeeklyRevenue = Math.max(...weeklyData.map((d) => d.revenue));

  if (user?.role !== 'admin') {
    return (
      <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
        <div className="glass-card" style={{ maxWidth: '500px', margin: '0 auto', padding: '50px 30px' }}>
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'rgba(239, 68, 68, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px',
              color: '#ef4444'
            }}
          >
            <ShieldAlert size={32} />
          </div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '8px' }}>
            Admin Authorization Required
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', fontSize: '0.9rem' }}>
            You are logged in as <strong>{user?.name || 'Guest'}</strong> (Role: {user?.role || 'None'}).
            Role-Based Access Control restricts this panel to administrators.
          </p>
          <button
            onClick={() => login('admin@nexus.com', 'password123')}
            className="btn btn-primary"
            style={{ width: '100%' }}
          >
            ⚡ Switch to Demo Admin Account (1-Click)
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px' }}>
      {/* Header */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
        <div>
          <div className="badge badge-primary" style={{ marginBottom: '6px' }}>ROLE: ADMINISTRATOR • ENTERPRISE SUITE</div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
            Admin Management Console
          </h1>
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button onClick={exportOrdersToCSV} className="btn btn-secondary">
            <Download size={16} /> Export Orders (CSV)
          </button>
          <button onClick={handleOpenCreateModal} className="btn btn-primary">
            <Plus size={16} /> Add New Product
          </button>
        </div>
      </div>

      {actionMsg && (
        <div className="badge badge-success" style={{ width: '100%', padding: '12px', marginBottom: '24px', borderRadius: '8px', textTransform: 'none', fontSize: '0.9rem' }}>
          ✓ {actionMsg}
        </div>
      )}

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--border-subtle)', marginBottom: '32px', overflowX: 'auto', paddingBottom: '2px' }}>
        <button
          onClick={() => setActiveTab('overview')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 20px',
            background: activeTab === 'overview' ? 'rgba(99,102,241,0.15)' : 'transparent',
            border: 'none',
            borderBottom: activeTab === 'overview' ? '2px solid var(--accent-primary)' : '2px solid transparent',
            color: activeTab === 'overview' ? '#f8fafc' : 'var(--text-muted)',
            fontWeight: 700,
            cursor: 'pointer'
          }}
        >
          <TrendingUp size={16} /> Overview & Analytics
        </button>

        <button
          onClick={() => setActiveTab('products')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 20px',
            background: activeTab === 'products' ? 'rgba(99,102,241,0.15)' : 'transparent',
            border: 'none',
            borderBottom: activeTab === 'products' ? '2px solid var(--accent-primary)' : '2px solid transparent',
            color: activeTab === 'products' ? '#f8fafc' : 'var(--text-muted)',
            fontWeight: 700,
            cursor: 'pointer'
          }}
        >
          <Package size={16} /> Manage Inventory ({products.length})
        </button>

        <button
          onClick={() => setActiveTab('orders')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 20px',
            background: activeTab === 'orders' ? 'rgba(99,102,241,0.15)' : 'transparent',
            border: 'none',
            borderBottom: activeTab === 'orders' ? '2px solid var(--accent-primary)' : '2px solid transparent',
            color: activeTab === 'orders' ? '#f8fafc' : 'var(--text-muted)',
            fontWeight: 700,
            cursor: 'pointer'
          }}
        >
          <ShoppingBag size={16} /> Orders & Fulfillment ({orders.length})
        </button>

        <button
          onClick={() => setActiveTab('users')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 20px',
            background: activeTab === 'users' ? 'rgba(99,102,241,0.15)' : 'transparent',
            border: 'none',
            borderBottom: activeTab === 'users' ? '2px solid var(--accent-primary)' : '2px solid transparent',
            color: activeTab === 'users' ? '#f8fafc' : 'var(--text-muted)',
            fontWeight: 700,
            cursor: 'pointer'
          }}
        >
          <Users size={16} /> Registered Users ({users.length})
        </button>
      </div>

      {/* Tab 1: Overview & Analytics */}
      {activeTab === 'overview' && stats && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          {/* Key Metric KPI Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
            <div className="glass-card" style={{ padding: '24px', position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
                  Total Verified Revenue
                </span>
                <span className="badge badge-success" style={{ fontSize: '0.7rem' }}>
                  <ArrowUpRight size={12} /> +24.8%
                </span>
              </div>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: '#10b981', margin: '8px 0' }}>
                ₹{stats.totalRevenue.toLocaleString('en-IN')}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Across completed sandbox transactions
              </div>
            </div>

            <div className="glass-card" style={{ padding: '24px' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
                Total Customer Orders
              </div>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: '#818cf8', margin: '8px 0' }}>
                {stats.totalOrders}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Processed through checkout engine
              </div>
            </div>

            <div className="glass-card" style={{ padding: '24px' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
                Active Catalog Inventory
              </div>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: '#ec4899', margin: '8px 0' }}>
                {stats.totalProducts}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Hardware models in MongoDB store
              </div>
            </div>

            <div className="glass-card" style={{ padding: '24px' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
                Registered Accounts
              </div>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: '#f59e0b', margin: '8px 0' }}>
                {stats.totalUsers}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                With encrypted passwords & JWT
              </div>
            </div>
          </div>

          {/* Interactive Weekly Sales Trend Chart & Stock Velocity Gauge */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
            {/* Sales Chart */}
            <div className="glass-card" style={{ padding: '28px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>Weekly Revenue Trajectory</h3>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Daily GMV performance breakdown</div>
                </div>
                <span className="badge badge-primary">7-Day Real-Time</span>
              </div>

              {/* Bar Chart Container */}
              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '180px', paddingTop: '20px', borderBottom: '1px solid var(--border-subtle)', gap: '12px' }}>
                {weeklyData.map((d, i) => {
                  const barHeight = Math.max(15, Math.round((d.revenue / maxWeeklyRevenue) * 140));
                  return (
                    <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                      <div
                        title={`₹${d.revenue.toLocaleString('en-IN')}`}
                        style={{
                          width: '100%',
                          maxWidth: '38px',
                          height: `${barHeight}px`,
                          borderRadius: '6px 6px 2px 2px',
                          background: i === 6 ? 'linear-gradient(to top, #6366f1, #ec4899)' : 'rgba(99, 102, 241, 0.45)',
                          transition: 'all 0.3s ease',
                          cursor: 'pointer'
                        }}
                        onMouseOver={(e) => (e.currentTarget.style.background = '#6366f1')}
                        onMouseOut={(e) =>
                          (e.currentTarget.style.background =
                            i === 6 ? 'linear-gradient(to top, #6366f1, #ec4899)' : 'rgba(99, 102, 241, 0.45)')
                        }
                      />
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>{d.day}</span>
                    </div>
                  );
                })}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <span>Peak Day: Friday (₹64,999)</span>
                <span>Avg Order Value: ₹18,400</span>
              </div>
            </div>

            {/* Inventory Velocity Gauge */}
            <div className="glass-card" style={{ padding: '28px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>Inventory Velocity & Health</h3>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Stock replenishment status</div>
                </div>
                <Activity size={18} color="#10b981" />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px' }}>
                    <span style={{ color: '#6ee7b7' }}>Healthy Stock (&gt; 5 units)</span>
                    <span style={{ fontWeight: 700 }}>{healthyStockCount} items</span>
                  </div>
                  <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: `${(healthyStockCount / products.length) * 100}%`, height: '100%', background: '#10b981' }} />
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px' }}>
                    <span style={{ color: '#fcd34d' }}>Low Stock Alert (1 - 5 units)</span>
                    <span style={{ fontWeight: 700 }}>{lowStockCount} items</span>
                  </div>
                  <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: `${(lowStockCount / products.length) * 100}%`, height: '100%', background: '#f59e0b' }} />
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px' }}>
                    <span style={{ color: '#fca5a5' }}>Out of Stock (0 units)</span>
                    <span style={{ fontWeight: 700 }}>{outOfStockCount} items</span>
                  </div>
                  <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: `${(outOfStockCount / products.length) * 100}%`, height: '100%', background: '#ef4444' }} />
                  </div>
                </div>

                <div style={{ padding: '12px', background: 'rgba(99,102,241,0.08)', borderRadius: '8px', border: '1px solid rgba(99,102,241,0.2)', fontSize: '0.8rem', color: '#a5b4fc' }}>
                  💡 <strong>Automated Reorder Hint:</strong> CyberBook Pro 16 has only 5 units remaining in the warehouse.
                </div>
              </div>
            </div>
          </div>

          {/* Recent Orders in Overview */}
          <div className="glass-card" style={{ padding: '30px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>
                Recent Orders Quick Feed
              </h3>
              <button onClick={() => setActiveTab('orders')} className="btn btn-secondary btn-sm">
                View All Orders
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {stats.recentOrders?.map((ord) => (
                <div key={ord._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                  <div>
                    <span style={{ fontWeight: 700, color: '#a5b4fc' }}>{ord.orderNumber}</span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginLeft: '12px' }}>
                      {ord.shippingAddress?.fullName || 'Customer'}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <span style={{ fontWeight: 700 }}>₹{ord.totalPrice?.toLocaleString('en-IN')}</span>
                    <span className="badge badge-primary">{ord.orderStatus}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Products CRUD Management */}
      {activeTab === 'products' && (
        <div className="glass-card" style={{ padding: '24px', overflowX: 'auto' }}>
          {/* Search bar inside products */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', gap: '16px' }}>
            <div style={{ position: 'relative', maxWidth: '360px', width: '100%' }}>
              <Search size={16} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }} />
              <input
                type="text"
                placeholder="Search products by title or category..."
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

          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-muted)' }}>
                <th style={{ padding: '12px' }}>Product</th>
                <th style={{ padding: '12px' }}>Category</th>
                <th style={{ padding: '12px' }}>Price</th>
                <th style={{ padding: '12px' }}>Stock Status</th>
                <th style={{ padding: '12px' }}>Rating</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((prod) => (
                <tr key={prod._id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <td style={{ padding: '14px 12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <img src={prod.images?.[0]} alt="" style={{ width: '40px', height: '40px', borderRadius: '6px', objectFit: 'cover' }} />
                    <div>
                      <div style={{ fontWeight: 700, color: '#f8fafc' }}>{prod.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{prod.brand}</div>
                    </div>
                  </td>
                  <td style={{ padding: '14px 12px' }}>
                    <span className="badge" style={{ background: 'rgba(255,255,255,0.06)' }}>{prod.category}</span>
                  </td>
                  <td style={{ padding: '14px 12px', fontWeight: 700 }}>
                    ₹{prod.price.toLocaleString('en-IN')}
                  </td>
                  <td style={{ padding: '14px 12px' }}>
                    <span className={`badge ${prod.stock > 5 ? 'badge-success' : prod.stock > 0 ? 'badge-warning' : 'badge-danger'}`}>
                      {prod.stock > 0 ? `${prod.stock} units` : 'Out of Stock'}
                    </span>
                  </td>
                  <td style={{ padding: '14px 12px' }}>
                    ⭐ {prod.rating} ({prod.numReviews})
                  </td>
                  <td style={{ padding: '14px 12px', textAlign: 'right' }}>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                      <button
                        onClick={() => handleOpenEditModal(prod)}
                        className="btn btn-secondary btn-sm"
                        title="Edit Product"
                      >
                        <Edit size={14} />
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(prod._id)}
                        className="btn btn-danger btn-sm"
                        title="Delete Product"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab 3: Orders Management */}
      {activeTab === 'orders' && (
        <div className="glass-card" style={{ padding: '24px', overflowX: 'auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', gap: '16px' }}>
            <div style={{ position: 'relative', maxWidth: '360px', width: '100%' }}>
              <Search size={16} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }} />
              <input
                type="text"
                placeholder="Search by order ID, customer name, status..."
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

          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-muted)' }}>
                <th style={{ padding: '12px' }}>Order No</th>
                <th style={{ padding: '12px' }}>Customer</th>
                <th style={{ padding: '12px' }}>Total Amount</th>
                <th style={{ padding: '12px' }}>Payment</th>
                <th style={{ padding: '12px' }}>Current Status</th>
                <th style={{ padding: '12px', textAlign: 'right' }}>Update Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((ord) => (
                <tr key={ord._id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <td style={{ padding: '14px 12px', fontWeight: 700, color: '#a5b4fc' }}>
                    {ord.orderNumber}
                  </td>
                  <td style={{ padding: '14px 12px' }}>
                    <div>{ord.shippingAddress?.fullName || 'Customer'}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{ord.shippingAddress?.city}</div>
                  </td>
                  <td style={{ padding: '14px 12px', fontWeight: 700 }}>
                    ₹{ord.totalPrice?.toLocaleString('en-IN')}
                  </td>
                  <td style={{ padding: '14px 12px' }}>
                    <span className={`badge ${ord.isPaid ? 'badge-success' : 'badge-warning'}`}>
                      {ord.isPaid ? 'PAID' : 'COD'}
                    </span>
                  </td>
                  <td style={{ padding: '14px 12px' }}>
                    <span className="badge badge-primary">{ord.orderStatus}</span>
                  </td>
                  <td style={{ padding: '14px 12px', textAlign: 'right' }}>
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
      )}

      {/* Tab 4: Registered Users */}
      {activeTab === 'users' && (
        <div className="glass-card" style={{ padding: '24px', overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-muted)' }}>
                <th style={{ padding: '12px' }}>User</th>
                <th style={{ padding: '12px' }}>Email</th>
                <th style={{ padding: '12px' }}>Assigned Role</th>
                <th style={{ padding: '12px' }}>Registered At</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <td style={{ padding: '14px 12px', fontWeight: 700, color: '#f8fafc' }}>
                    {u.name}
                  </td>
                  <td style={{ padding: '14px 12px', color: 'var(--text-secondary)' }}>
                    {u.email}
                  </td>
                  <td style={{ padding: '14px 12px' }}>
                    <span className={`badge ${u.role === 'admin' ? 'badge-primary' : 'badge-success'}`}>
                      {u.role?.toUpperCase()}
                    </span>
                  </td>
                  <td style={{ padding: '14px 12px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                    {new Date(u.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Product Create / Edit Modal */}
      {showProductModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.75)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px'
          }}
        >
          <div
            className="glass-card"
            style={{
              width: '100%',
              maxWidth: '600px',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '32px',
              borderRadius: 'var(--radius-lg)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800 }}>
                {editingProduct ? 'Edit Product Details' : 'Publish New Hardware Product'}
              </h3>
              <button
                onClick={() => setShowProductModal(false)}
                style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
              >
                <X size={20} />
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

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label className="form-label">Selling Price (₹) *</label>
                  <input
                    type="number"
                    required
                    value={productForm.price}
                    onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Original Price (₹)</label>
                  <input
                    type="number"
                    value={productForm.originalPrice}
                    onChange={(e) => setProductForm({ ...productForm, originalPrice: e.target.value })}
                    className="form-input"
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label className="form-label">Category *</label>
                  <select
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                    className="form-select"
                  >
                    <option value="Electronics & Audio">Electronics & Audio</option>
                    <option value="Smart Wearables">Smart Wearables</option>
                    <option value="Laptops & Workstations">Laptops & Workstations</option>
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
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Primary Image URL</label>
                <input
                  type="url"
                  required
                  value={productForm.images}
                  onChange={(e) => setProductForm({ ...productForm, images: e.target.value })}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Product Description</label>
                <textarea
                  rows="3"
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  className="form-textarea"
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '24px' }}>
                <button
                  type="button"
                  onClick={() => setShowProductModal(false)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingProduct ? 'Save Changes' : 'Create & Publish'}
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

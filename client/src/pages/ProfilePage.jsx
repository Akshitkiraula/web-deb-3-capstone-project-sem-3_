import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Package, MapPin, Clock, CheckCircle2, ArrowRight, Shield } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const ProfilePage = () => {
  const { user, updateProfile } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  // Profile Edit State
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [password, setPassword] = useState('');
  const [profileMsg, setProfileMsg] = useState({ text: '', type: '' });
  const [isUpdating, setIsUpdating] = useState(false);

  // Address State
  const [addresses, setAddresses] = useState([]);
  const [newStreet, setNewStreet] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newState, setNewState] = useState('');
  const [newPostal, setNewPostal] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [addressMsg, setAddressMsg] = useState('');

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const [ordersRes, profileRes] = await Promise.all([
          api.get('/orders/myorders'),
          api.get('/auth/profile')
        ]);
        setOrders(ordersRes.data.data || []);
        if (profileRes.data.data?.addresses) {
          setAddresses(profileRes.data.data.addresses);
        }
      } catch (err) {
        console.error('Failed to load profile data', err);
      } finally {
        setLoadingOrders(false);
      }
    };
    fetchUserData();
  }, []);

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setIsUpdating(true);
    setProfileMsg({ text: '', type: '' });

    const payload = { name };
    if (password) payload.password = password;

    const res = await updateProfile(payload);
    setIsUpdating(false);
    if (res.success) {
      setProfileMsg({ text: 'Profile updated successfully!', type: 'success' });
      setPassword('');
    } else {
      setProfileMsg({ text: res.error, type: 'error' });
    }
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    if (!newStreet || !newCity || !newPostal) return;

    try {
      const res = await api.post('/auth/address', {
        street: newStreet,
        city: newCity,
        state: newState || 'State',
        postalCode: newPostal,
        phone: newPhone,
        isDefault: addresses.length === 0
      });
      setAddresses(res.data.data);
      setNewStreet('');
      setNewCity('');
      setNewState('');
      setNewPostal('');
      setNewPhone('');
      setAddressMsg('New shipping address saved!');
      setTimeout(() => setAddressMsg(''), 3000);
    } catch (err) {
      console.error('Failed to save address', err);
    }
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '8px' }}>
          Customer Account & Orders
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Manage your credentials, delivery addresses, and track real-time fulfillment history.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px', alignItems: 'flex-start' }}>
        {/* Left Column: Account Details & Address Book */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* User Profile Card */}
          <div className="glass-card" style={{ padding: '30px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
              <img
                src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
                alt=""
                style={{ width: '64px', height: '64px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--accent-primary)' }}
              />
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>{user?.name}</h3>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{user?.email}</div>
                <div style={{ marginTop: '6px' }}>
                  <span className={`badge ${user?.role === 'admin' ? 'badge-primary' : 'badge-success'}`}>
                    {user?.role?.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>

            {profileMsg.text && (
              <div
                className={`badge ${profileMsg.type === 'success' ? 'badge-success' : 'badge-danger'}`}
                style={{ width: '100%', padding: '10px', marginBottom: '16px', borderRadius: '8px', textTransform: 'none' }}
              >
                {profileMsg.text}
              </div>
            )}

            <form onSubmit={handleProfileSubmit}>
              <div className="form-group">
                <label className="form-label">Display Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">New Password (Leave blank to keep unchanged)</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-input"
                />
              </div>

              <button type="submit" className="btn btn-primary" disabled={isUpdating}>
                {isUpdating ? 'Saving Changes...' : 'Save Profile Changes'}
              </button>
            </form>
          </div>

          {/* Address Book */}
          <div className="glass-card" style={{ padding: '30px' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MapPin size={18} color="var(--accent-primary)" /> Saved Delivery Addresses
            </h3>

            {addressMsg && (
              <div className="badge badge-success" style={{ width: '100%', padding: '8px', marginBottom: '14px', borderRadius: '6px' }}>
                {addressMsg}
              </div>
            )}

            {addresses.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '16px' }}>
                No saved addresses found. Add one below for faster checkout.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
                {addresses.map((addr, idx) => (
                  <div key={idx} style={{ padding: '12px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', border: '1px solid var(--border-subtle)', fontSize: '0.88rem' }}>
                    <div style={{ fontWeight: 600 }}>{addr.street}</div>
                    <div style={{ color: 'var(--text-secondary)' }}>{addr.city}, {addr.state} - {addr.postalCode}</div>
                    {addr.phone && <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Phone: {addr.phone}</div>}
                  </div>
                ))}
              </div>
            )}

            {/* Quick Add Address Form */}
            <form onSubmit={handleAddAddress} style={{ background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '8px' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '10px', color: '#a5b4fc' }}>+ Add New Address</div>
              <div className="form-group" style={{ marginBottom: '10px' }}>
                <input
                  type="text"
                  placeholder="Street / Flat / Colony"
                  value={newStreet}
                  onChange={(e) => setNewStreet(e.target.value)}
                  className="form-input"
                  required
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '10px' }}>
                <input
                  type="text"
                  placeholder="City"
                  value={newCity}
                  onChange={(e) => setNewCity(e.target.value)}
                  className="form-input"
                  required
                />
                <input
                  type="text"
                  placeholder="PIN Code"
                  value={newPostal}
                  onChange={(e) => setNewPostal(e.target.value)}
                  className="form-input"
                  required
                />
              </div>
              <button type="submit" className="btn btn-secondary btn-sm" style={{ width: '100%' }}>
                Save Address
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Order History */}
        <div className="glass-card" style={{ padding: '30px' }}>
          <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Package size={20} color="var(--accent-primary)" /> Order History ({orders.length})
          </h3>

          {loadingOrders ? (
            <div style={{ padding: '40px 0', textAlign: 'center', color: 'var(--text-muted)' }}>
              Loading order history...
            </div>
          ) : orders.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 0' }}>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>
                You have not placed any orders yet.
              </p>
              <Link to="/shop" className="btn btn-primary">
                Shop Current Deals
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {orders.map((o) => (
                <div
                  key={o._id}
                  style={{
                    padding: '18px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid var(--border-subtle)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <div>
                      <span style={{ fontWeight: 800, fontSize: '1rem', color: '#f8fafc' }}>{o.orderNumber}</span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginLeft: '8px' }}>
                        {new Date(o.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <span
                      className={`badge ${
                        o.orderStatus === 'Delivered'
                          ? 'badge-success'
                          : o.orderStatus === 'Shipped'
                          ? 'badge-primary'
                          : 'badge-warning'
                      }`}
                    >
                      {o.orderStatus}
                    </span>
                  </div>

                  {/* Order items preview */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '14px' }}>
                    {o.orderItems?.map((item, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <img src={item.image} alt="" style={{ width: '36px', height: '36px', borderRadius: '4px', objectFit: 'cover' }} />
                        <div style={{ flex: 1, fontSize: '0.85rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {item.name}
                        </div>
                        <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                          Qty: {item.quantity} × ₹{item.price.toLocaleString('en-IN')}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '10px', borderTop: '1px solid var(--border-subtle)' }}>
                    <div>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Total: </span>
                      <span style={{ fontWeight: 800, color: '#f8fafc' }}>₹{o.totalPrice?.toLocaleString('en-IN')}</span>
                      <span style={{ fontSize: '0.75rem', marginLeft: '6px', color: o.isPaid ? '#10b981' : '#f59e0b' }}>
                        ({o.isPaid ? 'PAID' : 'COD'})
                      </span>
                    </div>

                    <Link to={`/order-success/${o._id}`} className="btn btn-secondary btn-sm" style={{ fontSize: '0.8rem' }}>
                      Track Details <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;

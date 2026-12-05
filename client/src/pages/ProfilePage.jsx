import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, MapPin, ArrowRight } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { AVATAR_FALLBACK_IMAGE, HARDWARE_FALLBACK_IMAGE } from '../utils/imageFallback';

const ProfilePage = () => {
  const { user, updateProfile } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  const [name, setName] = useState(user?.name || '');
  const [password, setPassword] = useState('');
  const [profileMsg, setProfileMsg] = useState({ text: '', type: '' });
  const [isUpdating, setIsUpdating] = useState(false);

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
      setProfileMsg({ text: 'Profile updated successfully.', type: 'success' });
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
        state: newState || 'India',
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
      setAddressMsg('Delivery address saved.');
      setTimeout(() => setAddressMsg(''), 3000);
    } catch (err) {
      console.error('Failed to save address', err);
    }
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px 64px' }}>
      <div
        style={{
          marginBottom: '28px',
          paddingBottom: '20px',
          borderBottom: '1px solid var(--border-subtle)'
        }}
      >
        <div className="section-kicker" style={{ marginBottom: '6px' }}>
          Customer Account
        </div>
        <h1 style={{ fontSize: '1.9rem', fontWeight: 700, letterSpacing: '-0.025em' }}>
          Profile &amp; Orders
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '4px' }}>
          Manage your account details, saved delivery addresses, and shipment history.
        </p>
      </div>

      <div className="profile-grid">
        {/* Left: Profile & Address Book */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="surface-card" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '20px' }}>
              <img
                src={user?.avatar || AVATAR_FALLBACK_IMAGE}
                alt={user?.name}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = AVATAR_FALLBACK_IMAGE;
                }}
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '1.5px solid var(--border-strong)'
                }}
              />
              <div>
                <h2 style={{ fontSize: '1.15rem', fontWeight: 700 }}>{user?.name}</h2>
                <div className="mono" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{user?.email}</div>
                <div style={{ marginTop: '6px' }}>
                  <span className={`badge ${user?.role === 'admin' ? 'badge-signal' : 'badge-success'}`}>
                    {user?.role}
                  </span>
                </div>
              </div>
            </div>

            {profileMsg.text && (
              <div
                className={`badge ${profileMsg.type === 'success' ? 'badge-success' : 'badge-danger'}`}
                style={{ width: '100%', padding: '10px', marginBottom: '14px', textTransform: 'none' }}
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
                <label className="form-label">New Password (optional)</label>
                <input
                  type="password"
                  placeholder="Leave blank to keep current"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-input"
                />
              </div>

              <button type="submit" className="btn btn-primary" disabled={isUpdating}>
                {isUpdating ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          </div>

          {/* Address Book */}
          <div className="surface-card" style={{ padding: '24px' }}>
            <h2
              style={{
                fontSize: '1.08rem',
                fontWeight: 700,
                marginBottom: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <MapPin size={17} color="var(--accent-signal)" /> Saved Addresses
            </h2>

            {addressMsg && (
              <div className="badge badge-success" style={{ width: '100%', padding: '8px 10px', marginBottom: '14px', textTransform: 'none' }}>
                {addressMsg}
              </div>
            )}

            {addresses.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '14px' }}>
                No saved addresses yet. Add one below for faster checkout.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '18px' }}>
                {addresses.map((addr, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '12px',
                      background: 'var(--bg-secondary)',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-subtle)',
                      fontSize: '0.86rem'
                    }}
                  >
                    <div style={{ fontWeight: 600 }}>{addr.street}</div>
                    <div style={{ color: 'var(--text-secondary)' }}>
                      {addr.city}, {addr.state} - {addr.postalCode}
                    </div>
                    {addr.phone && (
                      <div className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.78rem', marginTop: '2px' }}>
                        {addr.phone}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            <form
              onSubmit={handleAddAddress}
              style={{
                background: 'var(--bg-secondary)',
                padding: '14px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-subtle)'
              }}
            >
              <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '10px' }}>
                + Add Delivery Address
              </div>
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
                  className="form-input mono"
                  required
                />
              </div>
              <button type="submit" className="btn btn-secondary btn-sm" style={{ width: '100%' }}>
                Save Address
              </button>
            </form>
          </div>
        </div>

        {/* Right: Order History */}
        <div className="surface-card" style={{ padding: '24px' }}>
          <h2
            style={{
              fontSize: '1.15rem',
              fontWeight: 700,
              marginBottom: '18px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <Package size={18} color="var(--accent-cyan)" /> Order History ({orders.length})
          </h2>

          {loadingOrders ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {[1, 2].map((n) => (
                <div key={n} className="skeleton" style={{ height: '130px', width: '100%' }} />
              ))}
            </div>
          ) : orders.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 0' }}>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '16px', fontSize: '0.92rem' }}>
                You have not placed any orders yet.
              </p>
              <Link to="/shop" className="btn btn-primary">
                Explore Catalog
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {orders.map((o) => (
                <div
                  key={o._id}
                  style={{
                    padding: '16px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-subtle)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
                    <div>
                      <span className="mono" style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--accent-cyan)' }}>
                        {o.orderNumber}
                      </span>
                      <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginLeft: '10px' }}>
                        {new Date(o.createdAt).toLocaleDateString('en-IN')}
                      </span>
                    </div>

                    <span
                      className={`badge ${
                        o.orderStatus === 'Delivered'
                          ? 'badge-success'
                          : o.orderStatus === 'Shipped'
                          ? 'badge-cyan'
                          : 'badge-warning'
                      }`}
                    >
                      {o.orderStatus}
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '14px' }}>
                    {o.orderItems?.map((item, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <img
                          src={item.image || HARDWARE_FALLBACK_IMAGE}
                          alt={item.name}
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = HARDWARE_FALLBACK_IMAGE;
                          }}
                          style={{ width: '36px', height: '36px', borderRadius: 'var(--radius-xs)', objectFit: 'cover', border: '1px solid var(--border-subtle)' }}
                        />
                        <div style={{ flex: 1, fontSize: '0.85rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {item.name}
                        </div>
                        <div className="mono" style={{ fontSize: '0.82rem', fontWeight: 600 }}>
                          {item.quantity} × ₹{item.price.toLocaleString('en-IN')}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      paddingTop: '10px',
                      borderTop: '1px solid var(--border-subtle)',
                      flexWrap: 'wrap',
                      gap: '10px'
                    }}
                  >
                    <div>
                      <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>Total: </span>
                      <span className="mono" style={{ fontWeight: 700 }}>
                        ₹{o.totalPrice?.toLocaleString('en-IN')}
                      </span>
                      <span
                        className="mono"
                        style={{
                          fontSize: '0.74rem',
                          marginLeft: '8px',
                          color: o.isPaid ? '#34d399' : '#fbbf24',
                          fontWeight: 600
                        }}
                      >
                        ({o.isPaid ? 'PAID' : 'COD'})
                      </span>
                    </div>

                    <Link to={`/order-success/${o._id}`} className="btn btn-secondary btn-sm">
                      Track <ArrowRight size={13} />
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

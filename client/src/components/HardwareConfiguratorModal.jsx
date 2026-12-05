import React, { useState } from 'react';
import {
  X,
  SlidersHorizontal,
  ArrowRight,
  ShoppingBag,
  Gamepad2,
  Code2,
  Headphones,
  Activity,
  RefreshCw
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNotification } from '../context/NotificationContext';
import { HARDWARE_FALLBACK_IMAGE } from '../utils/imageFallback';

const objectives = [
  {
    id: 'gaming',
    title: 'Esports & Gaming',
    desc: 'Low-latency wireless sensors, 240Hz OLED panels, and gasket-mounted keyboards.',
    icon: Gamepad2,
    cat: 'Gaming Gear'
  },
  {
    id: 'coding',
    title: 'Engineering & Creative',
    desc: 'High-RAM creator laptops and color-accurate workstation displays.',
    icon: Code2,
    cat: 'Laptops & Workstations'
  },
  {
    id: 'audio',
    title: 'Studio Audio & Focus',
    desc: 'Lossless ANC headphones and room-filling wireless speakers.',
    icon: Headphones,
    cat: 'Electronics & Audio'
  },
  {
    id: 'wearables',
    title: 'Wearables & Travel',
    desc: 'Titanium smartwatches with dual-band GPS and multi-day battery life.',
    icon: Activity,
    cat: 'Smart Wearables'
  }
];

const budgets = [
  { id: 'budget_tier1', label: 'Essential', range: 'Under ₹15,000', max: 15000 },
  { id: 'budget_tier2', label: 'Enthusiast', range: '₹15,000 – ₹50,000', min: 15000, max: 50000 },
  { id: 'budget_tier3', label: 'Flagship', range: 'Above ₹50,000', min: 50000 }
];

const HardwareConfiguratorModal = ({ onClose, allProducts = [] }) => {
  const [step, setStep] = useState(1);
  const [selectedObjective, setSelectedObjective] = useState(null);
  const [selectedBudget, setSelectedBudget] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const { addToCart } = useCart();
  const { showToast } = useNotification();

  const handleComputeRecommendations = () => {
    let filtered = allProducts.filter((p) => p.category === selectedObjective.cat);
    if (selectedBudget.max && !selectedBudget.min) {
      filtered = filtered.filter((p) => p.price <= selectedBudget.max);
    } else if (selectedBudget.min && selectedBudget.max) {
      filtered = filtered.filter((p) => p.price >= selectedBudget.min && p.price <= selectedBudget.max);
    } else if (selectedBudget.min && !selectedBudget.max) {
      filtered = filtered.filter((p) => p.price >= selectedBudget.min);
    }

    if (filtered.length === 0) {
      filtered = allProducts.filter((p) => p.category === selectedObjective.cat);
    }

    setRecommendations(filtered.slice(0, 2));
    setStep(3);
  };

  const handleAddBundleToCart = () => {
    recommendations.forEach((p) => addToCart(p, 1));
    showToast('Setup added to bag', `${recommendations.length} recommended items added`, 'success');
    onClose();
  };

  return (
    <div className="modal-backdrop" style={{ zIndex: 9999 }} onClick={onClose}>
      <div
        className="modal-panel animate-fade-in"
        style={{
          width: '100%',
          maxWidth: '680px',
          maxHeight: '90vh',
          overflowY: 'auto'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            padding: '18px 24px',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: 'var(--bg-secondary)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--accent-signal-soft)',
                border: '1px solid rgba(255, 92, 40, 0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent-signal)'
              }}
            >
              <SlidersHorizontal size={16} />
            </div>
            <div>
              <div style={{ fontSize: '1.08rem', fontWeight: 700 }}>Setup Finder</div>
              <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent-cyan)' }}>
                STEP 0{step} / 03 · {step === 1 ? 'WORKLOAD' : step === 2 ? 'BUDGET' : 'RECOMMENDED PAIRINGS'}
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="btn btn-secondary btn-sm"
            style={{ width: '34px', height: '34px', padding: 0 }}
          >
            <X size={16} />
          </button>
        </div>

        <div style={{ padding: '26px' }}>
          {step === 1 && (
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '4px' }}>
                What are you equipping for?
              </h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '18px' }}>
                Choose the primary category for your studio or desktop setup.
              </p>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                  gap: '12px',
                  marginBottom: '22px'
                }}
              >
                {objectives.map((obj) => {
                  const Icon = obj.icon;
                  const isSelected = selectedObjective?.id === obj.id;
                  return (
                    <div
                      key={obj.id}
                      onClick={() => setSelectedObjective(obj)}
                      style={{
                        padding: '16px',
                        borderRadius: 'var(--radius-sm)',
                        background: isSelected ? 'var(--accent-signal-soft)' : 'var(--bg-secondary)',
                        border: isSelected ? '1.5px solid var(--accent-signal)' : '1px solid var(--border-subtle)',
                        cursor: 'pointer',
                        transition: 'all var(--transition-fast)'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '9px', marginBottom: '6px' }}>
                        <Icon size={18} color={isSelected ? 'var(--accent-signal)' : 'var(--accent-cyan)'} />
                        <div style={{ fontWeight: 600, fontSize: '0.94rem' }}>{obj.title}</div>
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                        {obj.desc}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  onClick={() => setStep(2)}
                  className="btn btn-primary"
                  disabled={!selectedObjective}
                >
                  Continue <ArrowRight size={15} />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '4px' }}>
                Select your target budget
              </h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '18px' }}>
                We will filter our current inventory to match your range.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '22px' }}>
                {budgets.map((b) => {
                  const isSelected = selectedBudget?.id === b.id;
                  return (
                    <div
                      key={b.id}
                      onClick={() => setSelectedBudget(b)}
                      style={{
                        padding: '14px 18px',
                        borderRadius: 'var(--radius-sm)',
                        background: isSelected ? 'var(--accent-signal-soft)' : 'var(--bg-secondary)',
                        border: isSelected ? '1.5px solid var(--accent-signal)' : '1px solid var(--border-subtle)',
                        cursor: 'pointer',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 600 }}>{b.label}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Price tier</div>
                      </div>
                      <div className="mono" style={{ fontWeight: 700, fontSize: '0.96rem', color: isSelected ? 'var(--accent-signal)' : 'var(--text-primary)' }}>
                        {b.range}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <button onClick={() => setStep(1)} className="btn btn-secondary">
                  Back
                </button>
                <button
                  onClick={handleComputeRecommendations}
                  className="btn btn-primary"
                  disabled={!selectedBudget}
                >
                  Show Recommendations <ArrowRight size={15} />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <div style={{ marginBottom: '18px' }}>
                <span className="badge badge-success" style={{ marginBottom: '8px' }}>
                  In-Stock Recommendations
                </span>
                <h3 style={{ fontSize: '1.22rem', fontWeight: 700 }}>
                  Suggested Hardware for {selectedObjective.title}
                </h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                  Filtered for your {selectedBudget.range} target.
                </p>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '14px',
                  marginBottom: '22px'
                }}
              >
                {recommendations.map((p) => (
                  <div
                    key={p._id}
                    style={{
                      background: 'var(--bg-secondary)',
                      borderRadius: 'var(--radius-sm)',
                      padding: '14px',
                      border: '1px solid var(--border-subtle)',
                      display: 'flex',
                      flexDirection: 'column'
                    }}
                  >
                    <img
                      src={p.images?.[0] || HARDWARE_FALLBACK_IMAGE}
                      alt={p.name}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = HARDWARE_FALLBACK_IMAGE;
                      }}
                      style={{
                        width: '100%',
                        height: '124px',
                        objectFit: 'cover',
                        borderRadius: 'var(--radius-xs)',
                        marginBottom: '10px'
                      }}
                    />
                    <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--accent-cyan)', textTransform: 'uppercase' }}>
                      {p.category}
                    </div>
                    <div style={{ fontSize: '0.94rem', fontWeight: 600, margin: '4px 0 6px' }}>
                      {p.name}
                    </div>
                    <div className="mono" style={{ fontSize: '1.08rem', fontWeight: 700, marginTop: 'auto' }}>
                      ₹{p.price.toLocaleString('en-IN')}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                <button
                  onClick={() => {
                    setStep(1);
                    setSelectedObjective(null);
                    setSelectedBudget(null);
                  }}
                  className="btn btn-secondary btn-sm"
                >
                  <RefreshCw size={13} /> Start Over
                </button>

                <button onClick={handleAddBundleToCart} className="btn btn-primary" disabled={recommendations.length === 0}>
                  <ShoppingBag size={16} /> Add Recommended Items to Bag
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HardwareConfiguratorModal;

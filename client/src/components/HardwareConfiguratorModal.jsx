import React, { useState } from 'react';
import { X, Sparkles, ArrowRight, Check, ShoppingBag, Gamepad2, Code2, Headphones, Activity, RefreshCw } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNotification } from '../context/NotificationContext';

const objectives = [
  { id: 'gaming', title: 'Esports & Gaming', desc: 'Ultra-low latency, 240Hz visual fidelity & mechanical switches', icon: Gamepad2, cat: 'Gaming Gear' },
  { id: 'coding', title: 'Engineering & Coding', desc: 'Heavy multitasking, multi-screen real-estate & ergonomics', icon: Code2, cat: 'Laptops & Workstations' },
  { id: 'audio', title: 'Studio Audio & Hi-Fi', desc: 'Lossless audio streaming, studio microphones & ANC acoustics', icon: Headphones, cat: 'Electronics & Audio' },
  { id: 'wearables', title: 'Biometrics & Travel', desc: 'All-day smart tracking, titanium rings & heads-up AR vision', icon: Activity, cat: 'Smart Wearables' }
];

const budgets = [
  { id: 'budget_tier1', label: 'Budget-Friendly', range: 'Under ₹15,000', max: 15000 },
  { id: 'budget_tier2', label: 'Pro Enthusiast', range: '₹15,000 - ₹50,000', min: 15000, max: 50000 },
  { id: 'budget_tier3', label: 'Ultra Flagship', range: 'Above ₹50,000', min: 50000 }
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
    showToast('Bundle Added to Bag! 🚀', `Added ${recommendations.length} custom matched hardware items`, 'success');
    onClose();
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: 'rgba(5, 8, 15, 0.85)',
        backdropFilter: 'blur(16px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}
    >
      <div
        className="glass-card animate-fade-in"
        style={{
          width: '100%',
          maxWidth: '720px',
          borderRadius: '20px',
          background: '#0d1322',
          border: '1px solid rgba(99, 102, 241, 0.4)',
          overflow: 'hidden'
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '22px 28px',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: 'rgba(20, 27, 44, 0.7)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff'
              }}
            >
              <Sparkles size={20} />
            </div>
            <div>
              <div style={{ fontSize: '1.2rem', fontWeight: 800 }}>
                Hardware Match Configurator
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Step {step} of 3: {step === 1 ? 'Primary Objective' : step === 2 ? 'Budget Allocation' : 'Recommended Match'}
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="btn btn-secondary btn-sm"
            style={{ borderRadius: '50%', width: '36px', height: '36px', padding: 0 }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: '28px' }}>
          {/* Step 1: Select Objective */}
          {step === 1 && (
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '6px' }}>
                What is your main hardware focus?
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
                Select the domain you are building or upgrading your workstation for.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px', marginBottom: '24px' }}>
                {objectives.map((obj) => {
                  const Icon = obj.icon;
                  const isSelected = selectedObjective?.id === obj.id;
                  return (
                    <div
                      key={obj.id}
                      onClick={() => setSelectedObjective(obj)}
                      style={{
                        padding: '16px',
                        borderRadius: '12px',
                        background: isSelected ? 'rgba(99, 102, 241, 0.18)' : 'rgba(255,255,255,0.03)',
                        border: isSelected ? '2px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                        <Icon size={20} color={isSelected ? 'var(--accent-primary)' : '#94a3b8'} />
                        <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#f8fafc' }}>{obj.title}</div>
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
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
                  style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  Continue to Budget <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Select Budget */}
          {step === 2 && (
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '6px' }}>
                What is your target investment range?
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
                We will match specs and value algorithms according to your price ceiling.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
                {budgets.map((b) => {
                  const isSelected = selectedBudget?.id === b.id;
                  return (
                    <div
                      key={b.id}
                      onClick={() => setSelectedBudget(b)}
                      style={{
                        padding: '16px 20px',
                        borderRadius: '12px',
                        background: isSelected ? 'rgba(99, 102, 241, 0.18)' : 'rgba(255,255,255,0.03)',
                        border: isSelected ? '2px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
                        cursor: 'pointer',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 700, color: '#f8fafc' }}>{b.label}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Target price band</div>
                      </div>
                      <div style={{ fontWeight: 800, color: 'var(--accent-primary)', fontSize: '1.05rem' }}>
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
                  style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  Compute Recommendations <Sparkles size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Recommendations Output */}
          {step === 3 && (
            <div>
              <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <span className="badge badge-success" style={{ marginBottom: '8px' }}>
                  98.4% HARDWARE PROFILE MATCH
                </span>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800 }}>
                  Personalized Setup Recommendation
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Handpicked for: <strong>{selectedObjective.title}</strong> within <strong>{selectedBudget.range}</strong>
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', marginBottom: '24px' }}>
                {recommendations.map((p) => (
                  <div
                    key={p._id}
                    style={{
                      background: 'rgba(255,255,255,0.03)',
                      borderRadius: '12px',
                      padding: '16px',
                      border: '1px solid var(--border-subtle)',
                      display: 'flex',
                      flexDirection: 'column'
                    }}
                  >
                    <img
                      src={p.images?.[0]}
                      alt={p.name}
                      style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '8px', marginBottom: '10px' }}
                    />
                    <div style={{ fontSize: '0.75rem', color: '#a5b4fc', textTransform: 'uppercase', fontWeight: 700 }}>
                      {p.category}
                    </div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 700, margin: '4px 0 6px', color: '#f8fafc' }}>
                      {p.name}
                    </div>
                    <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--accent-primary)', marginTop: 'auto' }}>
                      ₹{p.price.toLocaleString('en-IN')}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button
                  onClick={() => {
                    setStep(1);
                    setSelectedObjective(null);
                    setSelectedBudget(null);
                  }}
                  className="btn btn-secondary btn-sm"
                  style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <RefreshCw size={14} /> Reconfigure
                </button>

                <button
                  onClick={handleAddBundleToCart}
                  className="btn btn-primary btn-lg"
                  style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <ShoppingBag size={18} /> Add Matched Setup to Bag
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

import React, { useState } from 'react';
import { MessageSquare, X, Send, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { HARDWARE_FALLBACK_IMAGE } from '../utils/imageFallback';

const AIAssistantModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const { addToCart } = useCart();

  const [messages, setMessages] = useState([
    {
      sender: 'desk',
      text: 'Welcome to the Nexus Hardware Desk. Ask for gear recommendations, spec comparisons, or active storewide promo codes.',
      suggestions: [
        'Best headphones for deep work',
        'Gaming setup under ₹10,000',
        'Creator workstation laptop',
        'Current promo codes'
      ]
    }
  ]);

  const handleSend = (userText) => {
    const query = (userText || input).trim();
    if (!query) return;

    const newMessages = [...messages, { sender: 'user', text: query }];
    setMessages(newMessages);
    setInput('');

    setTimeout(() => {
      let reply = {};
      const q = query.toLowerCase();

      if (q.includes('headphone') || q.includes('audio') || q.includes('music') || q.includes('anc') || q.includes('work') || q.includes('coding')) {
        reply = {
          sender: 'desk',
          text: 'For quiet studio focus, we recommend the AeroPulse Wireless Studio Pro (₹18,999). It pairs 45mm Neodymium drivers with 45-hour ANC battery life and lossless USB-C playback.',
          product: {
            _id: '6601b1b2c3d4e5f6a7b8c901',
            name: 'AeroPulse Wireless Studio Pro',
            price: 18999,
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80',
            category: 'Electronics & Audio'
          }
        };
      } else if (q.includes('gaming') || q.includes('mouse') || q.includes('10000') || q.includes('10,000') || q.includes('budget')) {
        reply = {
          sender: 'desk',
          text: 'Under ₹10,000, the Phantom Wireless Gaming Mouse 8K (₹6,999, 49g shell, 8000Hz polling) and Vortex Mechanical Keyboard RGB (₹9,499, gasket mount) are our highest-rated picks.',
          product: {
            _id: '6601b1b2c3d4e5f6a7b8c906',
            name: 'Phantom Wireless Gaming Mouse 8K',
            price: 6999,
            image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=400&q=80',
            category: 'Gaming Gear'
          }
        };
      } else if (q.includes('laptop') || q.includes('workstation') || q.includes('creator') || q.includes('video')) {
        reply = {
          sender: 'desk',
          text: 'The CyberBook Pro 16 M-Edition (₹1,49,999) features a 16-core processor, 32GB LPDDR5X memory, 1TB Gen4 SSD, and a 120Hz Mini-LED display built for heavy compiles and 4K/8K timelines.',
          product: {
            _id: '6601b1b2c3d4e5f6a7b8c903',
            name: 'CyberBook Pro 16 M-Edition',
            price: 149999,
            image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80',
            category: 'Laptops & Workstations'
          }
        };
      } else if (q.includes('coupon') || q.includes('discount') || q.includes('promo') || q.includes('code') || q.includes('offer')) {
        reply = {
          sender: 'desk',
          text: 'Active checkout promo codes:\n• CAPSTONE20 — 20% off storewide\n• NEXUS10 — 10% welcome discount\n• STUDENT500 — Flat ₹500 off\n\nApply any code in your Shopping Bag before checkout.'
        };
      } else if (q.includes('watch') || q.includes('titanium') || q.includes('fitness')) {
        reply = {
          sender: 'desk',
          text: 'The OmniWatch Ultra Titanium X (₹32,999) uses Grade 5 titanium, sapphire glass AMOLED, dual-band GPS, and up to 7 days of battery life.',
          product: {
            _id: '6601b1b2c3d4e5f6a7b8c902',
            name: 'OmniWatch Ultra Titanium X',
            price: 32999,
            image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80',
            category: 'Smart Wearables'
          }
        };
      } else {
        reply = {
          sender: 'desk',
          text: `We carry hardware across audio, wearables, laptops, and gaming peripherals. Ask about a specific category or active promo codes to get a direct recommendation.`,
          suggestions: ['Best headphones for deep work', 'Current promo codes', 'Gaming setup under ₹10,000']
        };
      }

      setMessages((prev) => [...prev, reply]);
    }, 300);
  };

  return (
    <div className="no-print">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="ai-desk-trigger"
        title="Hardware Desk Assistant"
        aria-label="Open Hardware Desk Assistant"
        style={{
          position: 'fixed',
          bottom: '16px',
          right: '16px',
          zIndex: 999,
          width: '44px',
          height: '44px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '50%',
          background: 'rgba(17, 19, 27, 0.94)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          color: 'var(--text-primary)',
          border: '1px solid var(--border-strong)',
          boxShadow: 'var(--sheen-top), var(--shadow-lg)'
        }}
      >
        <span
          className="pulse-dot"
          style={{
            position: 'absolute',
            top: '7px',
            right: '7px',
            width: '7px',
            height: '7px',
            borderRadius: '50%',
            background: 'var(--accent-signal)',
            boxShadow: '0 0 8px var(--accent-signal)'
          }}
        />
        <MessageSquare size={17} color="var(--accent-cyan)" />
      </button>

      {isOpen && (
        <div
          className="modal-panel animate-fade-in"
          style={{
            position: 'fixed',
            bottom: '76px',
            right: '20px',
            width: '360px',
            maxWidth: 'calc(100vw - 32px)',
            height: '490px',
            maxHeight: 'calc(100vh - 110px)',
            zIndex: 1000,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden'
          }}
        >
          <div
            style={{
              padding: '14px 18px',
              background: 'var(--bg-secondary)',
              borderBottom: '1px solid var(--border-subtle)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>Hardware Specialist Desk</div>
              <div className="mono" style={{ fontSize: '0.68rem', color: '#34d399', marginTop: '2px' }}>
                ● ONLINE · PRODUCT &amp; ORDER HELP
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              style={{ color: 'var(--text-muted)', padding: '4px' }}
              aria-label="Close help drawer"
            >
              <X size={17} />
            </button>
          </div>

          <div
            style={{
              flex: 1,
              padding: '16px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              background: 'var(--bg-primary)'
            }}
          >
            {messages.map((m, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: m.sender === 'user' ? 'flex-end' : 'flex-start'
                }}
              >
                <div
                  style={{
                    maxWidth: '88%',
                    padding: '10px 13px',
                    borderRadius: m.sender === 'user' ? '10px 10px 2px 10px' : '10px 10px 10px 2px',
                    background: m.sender === 'user' ? 'var(--accent-signal)' : 'var(--bg-surface)',
                    color: m.sender === 'user' ? '#ffffff' : 'var(--text-primary)',
                    fontSize: '0.84rem',
                    lineHeight: 1.5,
                    border: m.sender === 'user' ? 'none' : '1px solid var(--border-subtle)',
                    whiteSpace: 'pre-line'
                  }}
                >
                  {m.text}
                </div>

                {m.product && (
                  <div
                    style={{
                      width: '100%',
                      marginTop: '8px',
                      padding: '10px',
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border-strong)',
                      borderRadius: 'var(--radius-sm)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px'
                    }}
                  >
                    <img
                      src={m.product.image || HARDWARE_FALLBACK_IMAGE}
                      alt={m.product.name}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = HARDWARE_FALLBACK_IMAGE;
                      }}
                      style={{ width: '44px', height: '44px', borderRadius: 'var(--radius-xs)', objectFit: 'cover' }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis'
                        }}
                      >
                        {m.product.name}
                      </div>
                      <div className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-cyan)' }}>
                        ₹{m.product.price.toLocaleString('en-IN')}
                      </div>
                    </div>
                    <button
                      onClick={() => addToCart(m.product, 1)}
                      className="btn btn-primary btn-sm"
                      style={{ padding: '6px 10px', fontSize: '0.75rem' }}
                    >
                      <ShoppingBag size={12} /> Add
                    </button>
                  </div>
                )}

                {m.suggestions && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '8px' }}>
                    {m.suggestions.map((sug, sIdx) => (
                      <button
                        key={sIdx}
                        onClick={() => handleSend(sug)}
                        style={{
                          fontSize: '0.74rem',
                          padding: '5px 10px',
                          borderRadius: 'var(--radius-full)',
                          background: 'var(--bg-surface)',
                          border: '1px solid var(--border-strong)',
                          color: 'var(--text-secondary)'
                        }}
                      >
                        {sug}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            style={{
              padding: '10px 12px',
              borderTop: '1px solid var(--border-subtle)',
              display: 'flex',
              gap: '8px',
              background: 'var(--bg-secondary)'
            }}
          >
            <input
              type="text"
              placeholder="Ask about specs or promo codes..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="form-input"
              style={{ padding: '8px 12px', fontSize: '0.84rem' }}
            />
            <button type="submit" className="btn btn-primary btn-sm" style={{ padding: '0 12px' }} aria-label="Send">
              <Send size={14} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default AIAssistantModal;

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, X, Send, Bot, User, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

const AIAssistantModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const { addToCart } = useCart();

  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: "Hello! I am your **Nexus AI Hardware Advisor** ⚡. Ask me for recommendations, specs comparison, or active promo codes!",
      suggestions: [
        'Best headphones for coding?',
        'Gaming setup under ₹10,000',
        'Flagship creator workstation laptop',
        'Active discount coupons'
      ]
    }
  ]);

  const handleSend = (userText) => {
    const query = (userText || input).trim();
    if (!query) return;

    // Add user message
    const newMessages = [...messages, { sender: 'user', text: query }];
    setMessages(newMessages);
    setInput('');

    // Generate intelligent AI response based on hardware knowledge base
    setTimeout(() => {
      let aiReply = {};
      const q = query.toLowerCase();

      if (q.includes('headphone') || q.includes('audio') || q.includes('music') || q.includes('anc') || q.includes('coding')) {
        aiReply = {
          sender: 'ai',
          text: "For intense focus and studio acoustic clarity, I strongly recommend the **AeroPulse Wireless Studio Pro** (₹18,999). It features 45mm custom Neodymium drivers, 45-hour battery life, and high-res Active Noise Cancellation that blocks ambient distractions.",
          product: {
            _id: '6601b1b2c3d4e5f6a7b8c901',
            name: 'AeroPulse Wireless Studio Pro',
            price: 18999,
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80',
            category: 'Electronics & Audio'
          }
        };
      } else if (q.includes('gaming') || q.includes('mouse') || q.includes('10000') || q.includes('10,000') || q.includes('budget')) {
        aiReply = {
          sender: 'ai',
          text: "For high-performance esports under ₹10,000, check out the **Phantom Wireless Gaming Mouse 8K** (₹6,999) featuring a featherweight 49g chassis and 8000Hz polling rate, or the **Vortex Mechanical RGB Keyboard** (₹9,499) with gasket mounting!",
          product: {
            _id: '6601b1b2c3d4e5f6a7b8c906',
            name: 'Phantom Wireless Gaming Mouse 8K',
            price: 6999,
            image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=400&q=80',
            category: 'Gaming Gear'
          }
        };
      } else if (q.includes('laptop') || q.includes('workstation') || q.includes('creator') || q.includes('video')) {
        aiReply = {
          sender: 'ai',
          text: "Our highest-rated beast is the **CyberBook Pro 16 M-Edition** (₹1,49,999). Armed with a 16-Core Quantum Silicon CPU, 32GB LPDDR5X RAM, and a 120Hz Mini-LED Liquid Retina XDR screen, it handles 8K video timelines and compiler builds effortlessly.",
          product: {
            _id: '6601b1b2c3d4e5f6a7b8c903',
            name: 'CyberBook Pro 16 M-Edition',
            price: 149999,
            image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80',
            category: 'Laptops & Workstations'
          }
        };
      } else if (q.includes('coupon') || q.includes('discount') || q.includes('promo') || q.includes('offer')) {
        aiReply = {
          sender: 'ai',
          text: "🎉 Here are today's verified storewide promo coupons:\n\n• **CAPSTONE20** — 20% Instant Discount on all orders!\n• **NEXUS10** — 10% Storewide Welcome Voucher\n• **STUDENT500** — Flat ₹500 Student Hardware Grant\n\nApply any of these on the Cart or Checkout screen to save immediately!"
        };
      } else if (q.includes('watch') || q.includes('titanium') || q.includes('fitness')) {
        aiReply = {
          sender: 'ai',
          text: "The **OmniWatch Ultra Titanium X** (₹32,999) is constructed from Grade 5 aerospace titanium with dual-band GPS, 2000-nit AMOLED screen and 100m water resistance.",
          product: {
            _id: '6601b1b2c3d4e5f6a7b8c902',
            name: 'OmniWatch Ultra Titanium X',
            price: 32999,
            image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80',
            category: 'Smart Wearables'
          }
        };
      } else {
        aiReply = {
          sender: 'ai',
          text: `I found several matching hardware items for "${query}". You can browse our dedicated catalog filtered by category, or try asking about audio, gaming mice, monitors, or student discount codes!`,
          suggestions: [
            'Best headphones for coding?',
            'Active discount coupons',
            'Gaming setup under ₹10,000'
          ]
        };
      }

      setMessages((prev) => [...prev, aiReply]);
    }, 400);
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          zIndex: 999,
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '14px 22px',
          borderRadius: '999px',
          background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)',
          color: '#ffffff',
          fontWeight: 800,
          fontSize: '0.95rem',
          border: '1px solid rgba(255, 255, 255, 0.25)',
          boxShadow: '0 10px 30px rgba(99, 102, 241, 0.5), 0 0 20px rgba(236, 72, 153, 0.3)',
          cursor: 'pointer',
          transition: 'transform 0.2s ease'
        }}
        onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
        onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
      >
        <Sparkles size={20} />
        <span>Nexus AI Copilot</span>
        {messages.length > 1 && (
          <span style={{ background: '#fff', color: '#6366f1', borderRadius: '50%', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem' }}>
            {messages.length - 1}
          </span>
        )}
      </button>

      {/* Chat Window Modal */}
      {isOpen && (
        <div
          className="glass-card"
          style={{
            position: 'fixed',
            bottom: '90px',
            right: '24px',
            width: '380px',
            maxWidth: 'calc(100vw - 32px)',
            height: '520px',
            zIndex: 1000,
            display: 'flex',
            flexDirection: 'column',
            borderRadius: '20px',
            boxShadow: '0 20px 60px rgba(0,0,0,0.7), 0 0 35px rgba(99, 102, 241, 0.3)',
            border: '1px solid rgba(99, 102, 241, 0.4)',
            overflow: 'hidden',
            background: 'rgba(10, 13, 20, 0.95)',
            backdropFilter: 'blur(20px)'
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: '16px 20px',
              background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.3) 0%, rgba(236, 72, 153, 0.2) 100%)',
              borderBottom: '1px solid var(--border-subtle)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#6366f1', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                <Bot size={18} />
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: '0.95rem', color: '#f8fafc' }}>Nexus AI Advisor</div>
                <div style={{ fontSize: '0.7rem', color: '#34d399', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#34d399', display: 'inline-block' }}></span> Online & Ready
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages Body */}
          <div style={{ flex: 1, padding: '16px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '14px' }}>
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
                    maxWidth: '85%',
                    padding: '12px 14px',
                    borderRadius: m.sender === 'user' ? '14px 14px 2px 14px' : '14px 14px 14px 2px',
                    background: m.sender === 'user' ? 'linear-gradient(135deg, #6366f1 0%, #4338ca 100%)' : 'rgba(255, 255, 255, 0.06)',
                    color: '#f8fafc',
                    fontSize: '0.88rem',
                    lineHeight: 1.5,
                    border: m.sender === 'user' ? 'none' : '1px solid var(--border-subtle)',
                    whiteSpace: 'pre-line'
                  }}
                >
                  {m.text}
                </div>

                {/* Recommended Product Card Inside Chat */}
                {m.product && (
                  <div
                    style={{
                      width: '100%',
                      marginTop: '8px',
                      padding: '10px',
                      background: 'rgba(99, 102, 241, 0.1)',
                      border: '1px solid rgba(99, 102, 241, 0.3)',
                      borderRadius: '10px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px'
                    }}
                  >
                    <img src={m.product.image} alt="" style={{ width: '48px', height: '48px', borderRadius: '6px', objectFit: 'cover' }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#f8fafc', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {m.product.name}
                      </div>
                      <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#34d399' }}>
                        ₹{m.product.price.toLocaleString('en-IN')}
                      </div>
                    </div>
                    <button
                      onClick={() => addToCart(m.product, 1)}
                      className="btn btn-primary btn-sm"
                      style={{ fontSize: '0.75rem', padding: '6px 10px' }}
                    >
                      <ShoppingBag size={12} /> Add
                    </button>
                  </div>
                )}

                {/* Suggestions Pills */}
                {m.suggestions && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '10px' }}>
                    {m.suggestions.map((sug, sIdx) => (
                      <button
                        key={sIdx}
                        onClick={() => handleSend(sug)}
                        style={{
                          fontSize: '0.72rem',
                          padding: '5px 10px',
                          borderRadius: '999px',
                          background: 'rgba(255, 255, 255, 0.05)',
                          border: '1px solid rgba(255, 255, 255, 0.12)',
                          color: '#a5b4fc',
                          cursor: 'pointer'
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

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            style={{
              padding: '12px',
              borderTop: '1px solid var(--border-subtle)',
              display: 'flex',
              gap: '8px',
              background: 'rgba(0,0,0,0.3)'
            }}
          >
            <input
              type="text"
              placeholder="Ask about specs, gaming, or deals..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              style={{
                flex: 1,
                padding: '9px 12px',
                borderRadius: '8px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--border-subtle)',
                color: '#fff',
                fontSize: '0.85rem'
              }}
            />
            <button
              type="submit"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #6366f1 0%, #4338ca 100%)',
                color: '#fff',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default AIAssistantModal;

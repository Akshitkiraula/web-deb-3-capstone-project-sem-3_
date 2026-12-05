import React from 'react';
import { X, Printer } from 'lucide-react';

const InvoiceModal = ({ order, onClose }) => {
  if (!order) return null;

  const handlePrint = () => {
    window.print();
  };

  const invoiceNumber = `INV-${order.orderNumber?.replace('ORD-', '') || '2026-001'}`;
  const invoiceDate = new Date(order.createdAt || Date.now()).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });

  const cgst = Math.round((order.taxPrice || 0) / 2);
  const sgst = Math.round((order.taxPrice || 0) / 2);

  return (
    <div className="modal-backdrop" style={{ zIndex: 2000 }} onClick={onClose}>
      <div
        className="modal-panel animate-fade-in"
        style={{
          width: '100%',
          maxWidth: '820px',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Dark Obsidian Modal Chrome */}
        <div
          className="no-print"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '16px 24px',
            background: 'var(--bg-secondary)',
            borderBottom: '1px solid var(--border-subtle)',
            flexShrink: 0
          }}
        >
          <div className="mono" style={{ fontSize: '0.8rem', color: 'var(--accent-cyan)', fontWeight: 600 }}>
            GST TAX INVOICE · {invoiceNumber}
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button onClick={handlePrint} className="btn btn-primary btn-sm">
              <Printer size={14} /> Print / Save PDF
            </button>
            <button
              onClick={onClose}
              className="btn btn-secondary btn-sm"
              style={{ width: '34px', height: '34px', padding: 0 }}
              aria-label="Close invoice"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Crisp Paper-White Printable GST Invoice */}
        <div style={{ overflowY: 'auto', padding: '24px', background: 'var(--bg-primary)' }}>
          <div
            id="printableInvoice"
            style={{
              background: '#ffffff',
              color: '#151514',
              padding: '32px',
              borderRadius: 'var(--radius-sm)',
              boxShadow: '0 10px 30px rgba(0,0,0,0.4)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '28px', flexWrap: 'wrap', gap: '16px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <svg width="24" height="24" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                    <rect width="32" height="32" rx="6" fill="#151514" />
                    <rect x="8" y="8" width="7" height="16" fill="#F7F6F2" />
                    <rect x="17" y="8" width="7" height="7" fill="#FF5C28" />
                    <rect x="17" y="17" width="7" height="7" fill="#F7F6F2" />
                  </svg>
                  <span style={{ fontSize: '1.35rem', fontWeight: 700, letterSpacing: '-0.02em', color: '#151514' }}>
                    nexusmart
                  </span>
                </div>
                <div style={{ fontSize: '0.82rem', color: '#54524b' }}>Nexus Retail Technologies India Pvt. Ltd.</div>
                <div style={{ fontSize: '0.82rem', color: '#54524b' }}>100 Silicon Boulevard, Indiranagar, Bengaluru 560001</div>
                <div className="mono" style={{ fontSize: '0.76rem', color: '#7c7970', marginTop: '2px' }}>
                  GSTIN: 29AAACN8921K1ZM | CIN: U72900KA2026PTC109823
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '1.3rem', fontWeight: 700, letterSpacing: '-0.02em', color: '#151514' }}>TAX INVOICE</div>
                <div className="mono" style={{ fontSize: '0.88rem', fontWeight: 700, color: '#d44a27', marginTop: '4px' }}>
                  {invoiceNumber}
                </div>
                <div style={{ fontSize: '0.82rem', color: '#54524b' }}>Date: {invoiceDate}</div>
                <div className="mono" style={{ fontSize: '0.8rem', color: '#54524b' }}>Order: {order.orderNumber}</div>
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '24px',
                padding: '16px',
                background: '#f7f6f2',
                borderRadius: '6px',
                marginBottom: '26px',
                border: '1px solid #e4e1d8'
              }}
            >
              <div>
                <div className="mono" style={{ fontSize: '0.72rem', fontWeight: 600, color: '#7c7970', textTransform: 'uppercase', marginBottom: '4px' }}>
                  Billed &amp; Shipped To
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.96rem', color: '#151514' }}>{order.shippingAddress?.fullName}</div>
                <div style={{ fontSize: '0.84rem', color: '#54524b', lineHeight: 1.5, marginTop: '2px' }}>
                  {order.shippingAddress?.street}
                  <br />
                  {order.shippingAddress?.city}, {order.shippingAddress?.state} - {order.shippingAddress?.postalCode}
                  <br />
                  Phone: {order.shippingAddress?.phone}
                </div>
              </div>

              <div>
                <div className="mono" style={{ fontSize: '0.72rem', fontWeight: 600, color: '#7c7970', textTransform: 'uppercase', marginBottom: '4px' }}>
                  Payment &amp; Dispatch
                </div>
                <div style={{ fontSize: '0.84rem', color: '#54524b', lineHeight: 1.6 }}>
                  <div><strong>Payment Method:</strong> {order.paymentMethod}</div>
                  <div>
                    <strong>Status:</strong>{' '}
                    <span style={{ color: '#1b6b4b', fontWeight: 700 }}>
                      {order.isPaid ? 'PAID' : 'PENDING (COD)'}
                    </span>
                  </div>
                  <div><strong>Place of Supply:</strong> {order.shippingAddress?.state || 'Karnataka'}</div>
                  <div><strong>Order Status:</strong> {order.orderStatus}</div>
                </div>
              </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '26px', fontSize: '0.86rem' }}>
                <thead>
                  <tr style={{ background: '#efede7', borderBottom: '1.5px solid #ccc8bc', textAlign: 'left', color: '#151514' }}>
                    <th style={{ padding: '10px 12px' }}>#</th>
                    <th style={{ padding: '10px 12px' }}>Item Description</th>
                    <th style={{ padding: '10px 12px' }}>HSN</th>
                    <th style={{ padding: '10px 12px', textAlign: 'center' }}>Qty</th>
                    <th style={{ padding: '10px 12px', textAlign: 'right' }}>Unit Price</th>
                    <th style={{ padding: '10px 12px', textAlign: 'right' }}>Total (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  {order.orderItems?.map((item, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid #e4e1d8', color: '#151514' }}>
                      <td className="mono" style={{ padding: '11px 12px' }}>{idx + 1}</td>
                      <td style={{ padding: '11px 12px', fontWeight: 600 }}>{item.name}</td>
                      <td className="mono" style={{ padding: '11px 12px', color: '#7c7970' }}>8471.30</td>
                      <td className="mono" style={{ padding: '11px 12px', textAlign: 'center' }}>{item.quantity}</td>
                      <td className="mono" style={{ padding: '11px 12px', textAlign: 'right' }}>₹{item.price?.toLocaleString('en-IN')}</td>
                      <td className="mono" style={{ padding: '11px 12px', textAlign: 'right', fontWeight: 700 }}>
                        ₹{(item.price * item.quantity)?.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '34px' }}>
              <div style={{ width: '300px', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.88rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#54524b' }}>
                  <span>Taxable Value</span>
                  <span className="mono">₹{(order.itemsPrice || 0).toLocaleString('en-IN')}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#54524b' }}>
                  <span>CGST (9%)</span>
                  <span className="mono">₹{cgst.toLocaleString('en-IN')}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#54524b' }}>
                  <span>SGST (9%)</span>
                  <span className="mono">₹{sgst.toLocaleString('en-IN')}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#54524b' }}>
                  <span>Shipping</span>
                  <span className="mono" style={{ color: order.shippingPrice === 0 ? '#1b6b4b' : 'inherit' }}>
                    {order.shippingPrice === 0 ? 'FREE' : `₹${order.shippingPrice}`}
                  </span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '1.12rem',
                    fontWeight: 700,
                    paddingTop: '10px',
                    borderTop: '1.5px solid #151514',
                    color: '#151514'
                  }}
                >
                  <span>Grand Total</span>
                  <span className="mono">₹{(order.totalPrice || 0).toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                paddingTop: '18px',
                borderTop: '1px solid #e4e1d8',
                flexWrap: 'wrap',
                gap: '16px'
              }}
            >
              <div style={{ fontSize: '0.75rem', color: '#7c7970', maxWidth: '420px', lineHeight: 1.5 }}>
                This is a computer-generated tax invoice issued by Nexus Retail Technologies India Pvt. Ltd. and does not require a physical signature.
              </div>
              <div style={{ textAlign: 'right' }}>
                <div
                  className="mono"
                  style={{
                    display: 'inline-block',
                    border: '1.5px solid #151514',
                    borderRadius: '4px',
                    padding: '5px 12px',
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    marginBottom: '6px',
                    color: '#151514'
                  }}
                >
                  NEXUSMART VERIFIED INVOICE
                </div>
                <div style={{ fontSize: '0.78rem', fontWeight: 600, color: '#151514' }}>Authorized Signatory</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoiceModal;

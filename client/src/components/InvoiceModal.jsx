import React from 'react';
import { X, Printer, ShieldCheck, Download } from 'lucide-react';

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
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.85)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2000,
        padding: '20px'
      }}
    >
      <div
        className="glass-card"
        style={{
          width: '100%',
          maxWidth: '820px',
          maxHeight: '90vh',
          overflowY: 'auto',
          background: '#ffffff',
          color: '#0f172a',
          padding: '40px',
          borderRadius: '16px',
          boxShadow: '0 25px 60px rgba(0,0,0,0.5)',
          position: 'relative'
        }}
      >
        {/* Top Control Bar (Hidden during Print) */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', paddingBottom: '16px', borderBottom: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.9rem', color: '#64748b', fontWeight: 600 }}>
            GST Tax Invoice Generator • Capstone Enterprise Grade
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              onClick={handlePrint}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 16px',
                borderRadius: '8px',
                background: '#4f46e5',
                color: '#fff',
                fontWeight: 700,
                border: 'none',
                cursor: 'pointer'
              }}
            >
              <Printer size={16} /> Print / Save as PDF
            </button>
            <button
              onClick={onClose}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                background: '#f1f5f9',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: '#475569'
              }}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Printable Invoice Sheet */}
        <div id="printableInvoice">
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '30px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <span style={{ fontSize: '24px' }}>⚡</span>
                <span style={{ fontSize: '1.6rem', fontWeight: 800, color: '#0f172a' }}>
                  NEXUS<span style={{ color: '#4f46e5' }}>MART</span>
                </span>
              </div>
              <div style={{ fontSize: '0.85rem', color: '#64748b' }}>Nexus Retail Technologies India Pvt. Ltd.</div>
              <div style={{ fontSize: '0.85rem', color: '#64748b' }}>100 Silicon Boulevard, Tech Zone IV, Bengaluru - 560001</div>
              <div style={{ fontSize: '0.85rem', color: '#64748b' }}>GSTIN: 29AAACN8921K1ZM | CIN: U72900KA2026PTC109823</div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a' }}>TAX INVOICE</div>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#4f46e5', marginTop: '4px' }}>{invoiceNumber}</div>
              <div style={{ fontSize: '0.85rem', color: '#64748b' }}>Date: {invoiceDate}</div>
              <div style={{ fontSize: '0.85rem', color: '#64748b' }}>Order: {order.orderNumber}</div>
            </div>
          </div>

          {/* Customer & Shipping Details */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', padding: '16px', background: '#f8fafc', borderRadius: '10px', marginBottom: '30px', border: '1px solid #e2e8f0' }}>
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '4px' }}>
                Billed To & Shipped To:
              </div>
              <div style={{ fontWeight: 700, fontSize: '1rem', color: '#0f172a' }}>{order.shippingAddress?.fullName}</div>
              <div style={{ fontSize: '0.85rem', color: '#475569', lineHeight: 1.5 }}>
                {order.shippingAddress?.street}<br />
                {order.shippingAddress?.city}, {order.shippingAddress?.state} - {order.shippingAddress?.postalCode}<br />
                Phone: {order.shippingAddress?.phone}
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '4px' }}>
                Payment & Fulfillment Summary:
              </div>
              <div style={{ fontSize: '0.85rem', color: '#475569', lineHeight: 1.6 }}>
                <div><strong>Payment Mode:</strong> {order.paymentMethod}</div>
                <div><strong>Transaction Status:</strong> <span style={{ color: '#16a34a', fontWeight: 700 }}>{order.isPaid ? 'PAID' : 'PENDING'}</span></div>
                <div><strong>Place of Supply:</strong> {order.shippingAddress?.state || 'Karnataka'}</div>
                <div><strong>Fulfillment Milestone:</strong> {order.orderStatus}</div>
              </div>
            </div>
          </div>

          {/* Items Table */}
          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '30px', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ background: '#f1f5f9', borderBottom: '2px solid #cbd5e1', textAlign: 'left', color: '#334155' }}>
                <th style={{ padding: '10px 12px' }}>#</th>
                <th style={{ padding: '10px 12px' }}>Description of Goods</th>
                <th style={{ padding: '10px 12px' }}>HSN</th>
                <th style={{ padding: '10px 12px', textAlign: 'center' }}>Qty</th>
                <th style={{ padding: '10px 12px', textAlign: 'right' }}>Unit Rate</th>
                <th style={{ padding: '10px 12px', textAlign: 'right' }}>Total (₹)</th>
              </tr>
            </thead>
            <tbody>
              {order.orderItems?.map((item, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid #e2e8f0', color: '#1e293b' }}>
                  <td style={{ padding: '12px' }}>{idx + 1}</td>
                  <td style={{ padding: '12px', fontWeight: 600 }}>{item.name}</td>
                  <td style={{ padding: '12px', color: '#64748b' }}>8471.30</td>
                  <td style={{ padding: '12px', textAlign: 'center' }}>{item.quantity}</td>
                  <td style={{ padding: '12px', textAlign: 'right' }}>₹{item.price?.toLocaleString('en-IN')}</td>
                  <td style={{ padding: '12px', textAlign: 'right', fontWeight: 700 }}>
                    ₹{(item.price * item.quantity)?.toLocaleString('en-IN')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Tax Calculation & Totals */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '40px' }}>
            <div style={{ width: '320px', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#475569' }}>
                <span>Taxable Amount</span>
                <span>₹{(order.itemsPrice || 0).toLocaleString('en-IN')}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#475569' }}>
                <span>CGST (9%)</span>
                <span>₹{cgst.toLocaleString('en-IN')}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#475569' }}>
                <span>SGST (9%)</span>
                <span>₹{sgst.toLocaleString('en-IN')}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#475569' }}>
                <span>Shipping Charges</span>
                <span style={{ color: order.shippingPrice === 0 ? '#16a34a' : 'inherit' }}>
                  {order.shippingPrice === 0 ? 'FREE' : `₹${order.shippingPrice}`}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 800, color: '#0f172a', paddingTop: '10px', borderTop: '2px solid #cbd5e1' }}>
                <span>Grand Total</span>
                <span>₹{(order.totalPrice || 0).toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

          {/* Footer Signature & Legal Stamp */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', paddingTop: '20px', borderTop: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: '0.75rem', color: '#64748b', maxWidth: '400px' }}>
              This is a computer-generated tax invoice generated for the MERN Stack Capstone Project submission. No physical signature is required under section 169 of the CGST Act.
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ display: 'inline-block', border: '2px dashed #4f46e5', borderRadius: '8px', padding: '6px 14px', color: '#4f46e5', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>
                ⚡ NEXUS MART DIGITAL SEAL
              </div>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0f172a' }}>Authorized Signatory</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoiceModal;

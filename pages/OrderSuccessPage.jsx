import React, { useRef } from 'react';
import { CheckCircle, Download, Share2, Sparkles, Home, ShoppingBag } from 'lucide-react';
import html2canvas from 'html2canvas';

const OrderSuccessPage = ({ orderData, onNavigate }) => {
  const invoiceRef = useRef(null);

  const downloadInvoice = async () => {
    if (!invoiceRef.current) return;
    
    // Temporarily show the invoice for capture
    const element = invoiceRef.current;
    element.style.display = 'block';
    
    const canvas = await html2canvas(element, {
      backgroundColor: '#ffffff',
      scale: 2,
    });
    
    element.style.display = 'none';
    
    const link = document.createElement('a');
    link.download = `Invoice_${orderData.orderId}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  if (!orderData) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-6">
        <p className="text-secondary">No order data found.</p>
        <button onClick={() => onNavigate('home')} className="btn-primary">Go to Home</button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-20 text-center animate-fade-in">
      <div className="inline-flex items-center justify-center w-24 h-24 bg-green-500/20 rounded-full mb-8 animate-float">
        <CheckCircle size={48} className="text-green-500" />
      </div>
      
      <h1 className="text-4xl font-bold mb-4">Order Placed Successfully!</h1>
      <p className="text-secondary text-lg mb-8">
        Thank you for shopping with Ajith Pyro Parks. Your fireworks are being prepared for dispatch.
      </p>

      <div className="glass-card p-8 mb-12 space-y-6">
        <div className="flex justify-between items-center pb-6 border-b border-white/10">
          <div className="text-left">
            <p className="text-xs text-secondary uppercase tracking-widest">Order ID</p>
            <p className="font-bold text-accent-gold">#{orderData.orderId}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-secondary uppercase tracking-widest">Amount Paid</p>
            <p className="font-bold text-accent-pink">₹{orderData.total}</p>
          </div>
        </div>

        <div className="bg-accent-purple/10 border border-accent-purple/20 p-6 rounded-2xl flex items-center justify-between">
          <div className="flex items-center gap-4 text-left">
            <div className="w-12 h-12 bg-accent-purple rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(181,55,242,0.4)]">
              <Sparkles size={24} className="text-white" />
            </div>
            <div>
              <p className="font-bold text-accent-purple">Spark Points Earned</p>
              <p className="text-xs text-secondary">You earned 500 Spark Points!</p>
            </div>
          </div>
          <p className="text-2xl font-bold text-white">+500</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={downloadInvoice}
            className="glass-card bg-white/5 py-4 flex items-center justify-center gap-2 font-bold hover:bg-white/10"
          >
            <Download size={20} /> Download Bill
          </button>
          <button className="glass-card bg-white/5 py-4 flex items-center justify-center gap-2 font-bold hover:bg-white/10">
            <Share2 size={20} /> Share Order
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button onClick={() => onNavigate('home')} className="btn-primary w-full sm:w-auto px-12">
          <Home size={18} /> Home
        </button>
        <button onClick={() => onNavigate('products')} className="glass-card px-12 py-3 w-full sm:w-auto flex items-center justify-center gap-2">
          <ShoppingBag size={18} /> Continue Shopping
        </button>
      </div>

      {/* Hidden Invoice for html2canvas */}
      <div 
        ref={invoiceRef}
        style={{ display: 'none', width: '800px', padding: '40px', color: '#000', backgroundColor: '#fff', textAlign: 'left' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '40px' }}>
          <div>
            <h1 style={{ margin: 0, color: '#ff006e' }}>Ajith Pyro Parks</h1>
            <p style={{ margin: '5px 0', fontSize: '14px', color: '#666' }}>Premium Fireworks Store</p>
            <p style={{ margin: '5px 0', fontSize: '12px' }}>123 Fireworks Lane, Sivakasi</p>
            <p style={{ margin: '5px 0', fontSize: '12px' }}>Tamil Nadu - 626123</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <h2 style={{ margin: 0 }}>INVOICE</h2>
            <p style={{ margin: '5px 0', fontSize: '14px' }}>Order ID: #{orderData.orderId}</p>
            <p style={{ margin: '5px 0', fontSize: '14px' }}>Date: {new Date().toLocaleDateString()}</p>
          </div>
        </div>

        <div style={{ marginBottom: '40px' }}>
          <h3 style={{ borderBottom: '2px solid #eee', paddingBottom: '10px' }}>Customer Details</h3>
          <p style={{ margin: '5px 0' }}><strong>{orderData.address.name}</strong></p>
          <p style={{ margin: '5px 0' }}>{orderData.address.phone}</p>
          <p style={{ margin: '5px 0' }}>{orderData.address.email}</p>
          <p style={{ margin: '5px 0' }}>{orderData.address.address}, {orderData.address.city}, {orderData.address.state} - {orderData.address.pincode}</p>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '40px' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8f8f8', textAlign: 'left' }}>
              <th style={{ padding: '12px', borderBottom: '2px solid #eee' }}>Product</th>
              <th style={{ padding: '12px', borderBottom: '2px solid #eee' }}>Qty</th>
              <th style={{ padding: '12px', borderBottom: '2px solid #eee' }}>Price</th>
              <th style={{ padding: '12px', borderBottom: '2px solid #eee' }}>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {orderData.items.map((item, idx) => (
              <tr key={idx}>
                <td style={{ padding: '12px', borderBottom: '1px solid #eee' }}>{item.product.nameEng}</td>
                <td style={{ padding: '12px', borderBottom: '1px solid #eee' }}>{item.quantity}</td>
                <td style={{ padding: '12px', borderBottom: '1px solid #eee' }}>₹{item.product.price}</td>
                <td style={{ padding: '12px', borderBottom: '1px solid #eee' }}>₹{item.product.price * item.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{ width: '300px', marginLeft: 'auto', textAlign: 'right' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
            <span>Subtotal:</span>
            <span>₹{orderData.subtotal || Math.round(orderData.total / 1.18)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
            <span>GST (18%):</span>
            <span>₹{orderData.tax || Math.round(orderData.total - (orderData.total / 1.18))}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '20px', color: '#ff006e', borderTop: '2px solid #eee', paddingTop: '10px' }}>
            <span>Total:</span>
            <span>₹{orderData.total}</span>
          </div>
        </div>

        <div style={{ marginTop: '100px', textAlign: 'center', color: '#999', fontSize: '14px' }}>
          <p>Thank you for choosing Ajith Pyro Parks!</p>
          <p>Visit us again at www.ajithpyro.com</p>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessPage;

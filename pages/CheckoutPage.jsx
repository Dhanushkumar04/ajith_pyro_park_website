import React, { useState } from 'react';
import { CreditCard, Truck, ShieldCheck, ArrowLeft, Loader2 } from 'lucide-react';

const CheckoutPage = ({ cart, onNavigate, onPlaceOrder }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    pincode: '',
    city: '',
    state: ''
  });

  const [paymentMethod, setPaymentMethod] = useState('razorpay');
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = cart.reduce((acc, item) => acc + (item.product.discounted_price * item.quantity), 0);
  const tax = Math.round(subtotal * 0.18);
  const shipping = subtotal > 2000 ? 0 : 150;
  const total = subtotal + tax + shipping;

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Pass data to parent to handle Razorpay logic
    await onPlaceOrder({
      address: formData,
      paymentMethod,
      amount: total
    });

    setIsProcessing(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fade-in">
      <button 
        onClick={() => onNavigate('cart')}
        className="flex items-center gap-2 text-secondary hover:text-white transition-colors mb-6 sm:mb-8 group"
      >
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> Back to Cart
      </button>

      <h1 className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-12">Checkout</h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12">
        {/* Shipping Form */}
        <div className="lg:col-span-2 space-y-6 sm:space-y-8">
          <div className="glass-card rich-card p-5 sm:p-8">
            <h2 className="text-lg sm:text-xl font-bold mb-5 sm:mb-6 flex items-center gap-2">
              <Truck size={22} className="text-accent-pink" /> Delivery Address
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <div className="space-y-2">
                <label className="text-xs sm:text-sm font-medium text-secondary">Full Name</label>
                <input required name="name" value={formData.name} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 sm:p-3 text-sm sm:text-base focus:border-accent-pink outline-none transition-all" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-xs sm:text-sm font-medium text-secondary">Phone Number</label>
                <input required name="phone" value={formData.phone} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 sm:p-3 text-sm sm:text-base focus:border-accent-pink outline-none transition-all" placeholder="+91 98765 43210" />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-xs sm:text-sm font-medium text-secondary">Email Address</label>
                <input required type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 sm:p-3 text-sm sm:text-base focus:border-accent-pink outline-none transition-all" placeholder="john@example.com" />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-xs sm:text-sm font-medium text-secondary">Complete Address</label>
                <textarea required name="address" value={formData.address} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 sm:p-3 text-sm sm:text-base focus:border-accent-pink outline-none transition-all h-20 sm:h-24" placeholder="House No, Street, Landmark..."></textarea>
              </div>
              <div className="space-y-2">
                <label className="text-xs sm:text-sm font-medium text-secondary">Pincode</label>
                <input required name="pincode" value={formData.pincode} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 sm:p-3 text-sm sm:text-base focus:border-accent-pink outline-none transition-all" placeholder="626123" />
              </div>
              <div className="space-y-2">
                <label className="text-xs sm:text-sm font-medium text-secondary">City</label>
                <input required name="city" value={formData.city} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 sm:p-3 text-sm sm:text-base focus:border-accent-pink outline-none transition-all" placeholder="Sivakasi" />
              </div>
              <div className="space-y-2">
                <label className="text-xs sm:text-sm font-medium text-secondary">State</label>
                <input required name="state" value={formData.state} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 sm:p-3 text-sm sm:text-base focus:border-accent-pink outline-none transition-all" placeholder="Tamil Nadu" />
              </div>
            </div>
          </div>

          <div className="glass-card rich-card p-5 sm:p-8">
            <h2 className="text-lg sm:text-xl font-bold mb-5 sm:mb-6 flex items-center gap-2">
              <CreditCard size={22} className="text-accent-gold" /> Payment Method
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <label 
                className={`flex items-center justify-between p-3 sm:p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  paymentMethod === 'razorpay' ? 'border-accent-pink bg-accent-pink/5' : 'border-white/10 bg-white/5 hover:border-white/20'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input type="radio" name="payment" checked={paymentMethod === 'razorpay'} onChange={() => setPaymentMethod('razorpay')} className="hidden" />
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'razorpay' ? 'border-accent-pink' : 'border-white/40'}`}>
                    {paymentMethod === 'razorpay' && <div className="w-2 h-2 bg-accent-pink rounded-full"></div>}
                  </div>
                  <div>
                    <p className="font-bold text-sm sm:text-base">Online Payment</p>
                    <p className="text-[10px] sm:text-xs text-secondary">Razorpay (Cards, UPI, Netbanking)</p>
                  </div>
                </div>
                <img src="https://razorpay.com/favicon.png" alt="Razorpay" className="w-5 sm:w-6 h-5 sm:h-6 grayscale brightness-200" />
              </label>

              <label 
                className={`flex items-center justify-between p-3 sm:p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  paymentMethod === 'cod' ? 'border-accent-gold bg-accent-gold/5' : 'border-white/10 bg-white/5 hover:border-white/20'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input type="radio" name="payment" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} className="hidden" />
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'cod' ? 'border-accent-gold' : 'border-white/40'}`}>
                    {paymentMethod === 'cod' && <div className="w-2 h-2 bg-accent-gold rounded-full"></div>}
                  </div>
                  <div>
                    <p className="font-bold text-sm sm:text-base">Cash On Delivery</p>
                    <p className="text-[10px] sm:text-xs text-secondary">Pay when you receive</p>
                  </div>
                </div>
                <Truck size={24} className="text-secondary opacity-50 w-5 sm:w-6 h-5 sm:h-6" />
              </label>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="glass-card rich-card p-5 sm:p-6 sticky top-24 space-y-5 sm:space-y-6">
            <h2 className="text-lg sm:text-xl font-bold pb-3 sm:pb-4 border-b border-white/10">Summary</h2>
            
            <div className="space-y-3 max-h-48 overflow-y-auto pr-2 no-scrollbar">
              {cart.map(item => (
                <div key={item.product.id} className="flex justify-between text-xs sm:text-sm">
                  <span className="text-secondary">{item.product.name} x {item.quantity}</span>
                  <span className="font-medium">₹{item.product.discounted_price * item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="space-y-3 pt-3 sm:pt-4 border-t border-white/10">
              <div className="flex justify-between text-xs sm:text-sm text-secondary">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm text-secondary">
                <span>GST (18%)</span>
                <span>₹{tax}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm text-secondary">
                <span>Shipping</span>
                <span>₹{shipping}</span>
              </div>
              <div className="flex justify-between text-lg sm:text-xl font-bold pt-3 sm:pt-4 border-t border-white/10">
                <span>Total</span>
                <span className="text-accent-pink">₹{total}</span>
              </div>
            </div>

            <button 
              type="submit"
              disabled={isProcessing}
              className="btn-primary w-full py-3 sm:py-4 text-sm sm:text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? (
                <><Loader2 className="animate-spin" size={18} /> Processing...</>
              ) : (
                paymentMethod === 'razorpay' ? 'Pay Now' : 'Place Order'
              )}
            </button>

            <div className="flex items-center gap-2 text-[10px] text-secondary justify-center">
              <ShieldCheck size={14} className="text-green-400" /> Secure SSL Encrypted Checkout
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CheckoutPage;

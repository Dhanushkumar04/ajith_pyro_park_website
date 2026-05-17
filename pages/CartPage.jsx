import React from 'react';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react';

const CartPage = ({ cart, onUpdateQty, onRemove, onNavigate }) => {
  const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const tax = Math.round(subtotal * 0.18);
  const shipping = subtotal > 2000 ? 0 : 150;
  const total = subtotal + tax + shipping;

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 flex flex-col items-center justify-center space-y-6 animate-fade-in">
        <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center">
          <ShoppingBag size={48} className="text-secondary" />
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
          <p className="text-secondary">Looks like you haven't added any sparks to your cart yet.</p>
        </div>
        <button onClick={() => onNavigate('products')} className="btn-primary">
          Browse Products <ArrowRight size={18} />
        </button>
      </div>
    );
  }

  return (
    <>
      <button
        onClick={() => onNavigate('products')}
        className="flex items-center gap-2 text-secondary hover:text-white transition-colors pt-6 px-4"
      >
        <ArrowLeft size={18} /> Continue Shopping
      </button>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6  animate-fade-in">
        <h1 className="text-4xl font-bold mb-8">Shopping Cart ({cart.length})</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Order Summary */}
          <div className="order-last lg:col-span-1 lg:order-first">
            <div className="glass-card rich-card p-6 sticky  space-y-6">
              <h2 className="text-xl font-bold pb-4 border-b border-white/10 ">Order Summary</h2>
              <div className="space-y-4">
                <div className="flex justify-between text-secondary text-sm sm:text-base">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-secondary text-sm sm:text-base">
                  <span>Tax (GST 18%)</span>
                  <span>₹{tax}</span>
                </div>
                <div className="flex justify-between text-secondary text-sm sm:text-base">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? <span className="text-green-400">FREE</span> : `₹${shipping}`}</span>
                </div>
                {shipping > 0 && (
                  <p className="text-[10px] text-accent-gold">Add ₹{2000 - subtotal} more for free shipping!</p>
                )}
                <div className="flex justify-between text-lg sm:text-xl font-bold pt-4 border-t border-white/10">
                  <span>Total</span>
                  <span className="text-accent-pink">₹{total}</span>
                </div>
              </div>

              <button onClick={() => onNavigate('checkout')} className="btn-primary w-full py-3 sm:py-4 text-sm sm:text-lg">
                Proceed to Checkout
              </button>
            </div>
          </div>

          {/* Cart Items */}
          <div className="order-first lg:col-span-2 space-y-4 lg:order-last">
            {cart.map((item) => (
              <div key={item.product.id} className="glass-card rich-card p-4 flex flex-col sm:flex-row gap-6 relative group">
                <div className="w-full sm:w-32 h-32 rounded-xl overflow-hidden flex-shrink-0 bg-white/5 p-2 flex items-center justify-center">
                  <img src={item.product.image_url} alt={item.product.name} className="max-w-full max-h-full object-contain" />
                </div>
                <div className="flex-grow space-y-1">
                  <div className="flex justify-between items-start">
                    <div className="pr-8">
                      <h3 className="text-lg font-bold">{item.product.name}</h3>
                      <p className="text-accent-gold text-sm font-medium">{item.product.nameTamil}</p>
                      <p className="text-secondary text-xs uppercase mt-1">{item.product.category}</p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemove(item.product.id);
                      }}
                      className="absolute top-4 right-4 p-2 text-secondary hover:text-red-400 hover:bg-red-500/10 rounded-lg border border-white/10 hover:border-red-500/30 transition-all duration-300 z-50 cursor-pointer"
                      title="Remove from cart"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between mt-4 gap-4">
                    {/* Added relative z-50 to break through invisible layout layers */}
                    <div className="flex items-center gap-4 bg-white/10 rounded-lg p-1 border border-white/20 select-none relative z-50">
                      <button
                        onClick={(e) => {
                          e.stopPropagation(); // Prevents parent containers from capturing the action
                          console.log("Decreasing Qty for:", item.product.id);
                          onUpdateQty(item.product.id, item.quantity - 1);
                        }}
                        className="p-1.5 hover:bg-white/20 rounded-md transition-colors text-white cursor-pointer relative z-50"
                        style={{ pointerEvents: 'auto' }}
                      >
                        <Minus size={16} />
                      </button>
                      <span className="font-bold w-4 text-center text-white">{item.quantity}</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation(); // Prevents event bubbling issues
                          console.log("Increasing Qty for:", item.product.id);
                          onUpdateQty(item.product.id, item.quantity + 1);
                        }}
                        className="p-1.5 hover:bg-white/20 rounded-md transition-colors text-white cursor-pointer relative z-50"
                        style={{ pointerEvents: 'auto' }}
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold">₹{item.product.price * item.quantity}</p>
                      <p className="text-secondary text-xs">₹{item.product.price} each</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}


          </div>
        </div>
      </div>
    </>
  );
};

export default CartPage;
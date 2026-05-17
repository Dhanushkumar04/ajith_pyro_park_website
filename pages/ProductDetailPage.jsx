import React, { useEffect } from 'react';
import { ShoppingCart, Zap, ShieldCheck, AlertTriangle, ArrowLeft, Star, Plus, Minus } from 'lucide-react';

const ProductDetailPage = ({ product, onNavigate, onAddToCart, setSelectedProduct, products, cart = [], onUpdateQty }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
        <p className="text-secondary">Product not found</p>
        <button onClick={() => onNavigate('products')} className="btn-primary">Back to Shop</button>
      </div>
    );
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const getProductQuantity = (productId) => {
    const cartItem = cart.find(item => item.product.id == productId);
    return cartItem ? cartItem.quantity : 0;
  };

  const quantity = getProductQuantity(product.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <button
        onClick={() => onNavigate('products')}
        className="flex items-center gap-2 text-secondary hover:text-white transition-colors mb-8 group"
      >
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> Back to Collection
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-stretch mb-0">
        {/* Product Image */}
        <div className="glass-card rich-card p-2 bg-white/5 flex flex-col">
          <div className="relative rounded-lg overflow-hidden flex-grow flex items-center justify-center bg-white/5 h-[200px] sm:h-[300px] md:h-[400px]">
            <img
              src={product.image_url}
              alt={product.name}
              className="w-full h-full object-contain p-4"
            />
            {product.discount > 0 && (
              <div className="absolute top-4 left-4 bg-accent-pink px-3 py-1 rounded-full text-xs font-bold shadow-xl">
                {product.discount}% OFF
              </div>
            )}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col h-full justify-between py-1 mt-4 lg:mt-0">
          <div>
            <p className="text-accent-gold text-xs sm:text-sm mb-1 uppercase tracking-wider">{product.category}</p>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-0 uppercase leading-tight">{product.name}</h1>
            <p className="text-lg sm:text-xl md:text-2xl font-bold text-accent-pink mb-2 sm:mb-3">{product.nameTamil}</p>

            <div className="flex items-center gap-2 mb-5">
              <div className="flex text-accent-gold">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <span className="text-secondary text-xs">(4.9/5 based on 120+ reviews)</span>
            </div>

            <div className="mb-4 space-y-0.5">
              <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                <span className="text-2xl sm:text-3xl font-bold text-white">₹{product.price}</span>
                {product.discount > 0 && (
                  <span className="text-secondary text-base sm:text-lg line-through">₹{product.originalPrice}</span>
                )}
                {product.discount > 0 && (
                  <span className="text-green-400 text-xs sm:text-sm font-medium sm:ml-2">
                    You save ₹{product.originalPrice - product.price}!
                  </span>
                )}
              </div>
              <p className="text-green-400 text-[9px] sm:text-[10px] font-medium">Inclusive of all taxes</p>
            </div>

            <div className="mb-8">
              <p className="text-secondary text-sm md:text-base leading-relaxed max-w-xl">
                {product.description}
              </p>
            </div>

            {/* Features & Safety */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {/* Key Features */}
              <div>
                <h3 className="flex items-center gap-1.5 font-bold mb-3 text-accent-gold text-xs">
                  <ShieldCheck size={14} /> Key Features
                </h3>
                <ul className="space-y-2">
                  {product.features && product.features.slice(0, 2).map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-[11px] text-secondary">
                      <div className="w-1 h-1 bg-accent-pink rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Safety Tips */}
              <div>
                <h3 className="flex items-center gap-1.5 font-bold mb-3 text-red-400 text-xs">
                  <AlertTriangle size={14} /> Safety Tips
                </h3>
                <ul className="space-y-2">
                  {product.safetyTips && product.safetyTips.slice(0, 2).map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-[11px] text-secondary">
                      <span className="font-bold text-accent-gold text-[10px]">{idx + 1}.</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pb-6 sm:pb-8 border-b border-white/20">
              {quantity === 0 ? (
                <button
                  onClick={() => onAddToCart(product)}
                  className="bg-accent-pink hover:bg-accent-pink/90 text-white font-bold py-3 sm:py-3.5 px-4 sm:px-6 rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-accent-pink/20 text-sm sm:text-base w-full"
                >
                  <ShoppingCart size={18} className="w-[16px] h-[16px] sm:w-[18px] sm:h-[18px]" /> Add to Cart
                </button>
              ) : (
                <div className="flex items-center justify-between bg-white/5 rounded-lg p-2 border border-white/10 select-none">
                  <button
                    onClick={() => onUpdateQty(product.id, quantity - 1)}
                    className="p-1.5 hover:bg-white/10 rounded-md transition-colors text-white"
                  >
                    <Minus size={18} />
                  </button>
                  <span className="font-bold text-lg text-white w-8 text-center">{quantity}</span>
                  <button
                    onClick={() => onUpdateQty(product.id, quantity + 1)}
                    className="p-1.5 hover:bg-white/10 rounded-md transition-colors text-white"
                  >
                    <Plus size={18} />
                  </button>
                </div>
              )}
              <button
                onClick={() => { if (quantity === 0) onAddToCart(product); onNavigate('cart'); }}
                className="bg-accent-gold hover:bg-accent-gold/90 text-black font-bold py-3 sm:py-3.5 px-4 sm:px-6 rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-accent-gold/20 text-sm sm:text-base w-full"
              >
                <Zap size={18} className="w-[16px] h-[16px] sm:w-[18px] sm:h-[18px]" /> Buy It Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* You May Also Like */}
      {relatedProducts.length > 0 && (
        <section>
          <h2 className="text-3xl font-bold mb-10 mt-16 flex justify-center bg-gradient-to-r from-accent-pink to-accent-gold bg-clip-text text-transparent">
            You May Also Like
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <div
                key={p.id}
                className="glass-card rich-card p-4 group cursor-pointer"
                onClick={() => setSelectedProduct(p)}
              >
                <div className="aspect-square rounded-xl overflow-hidden mb-4 bg-white/5 p-4 flex items-center justify-center">
                  <img src={p.image_url} alt={p.name} className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-500" />
                </div>
                <h3 className="font-bold">{p.name}</h3>
                <p className="text-accent-gold text-xs mb-2">{p.nameTamil}</p>
                <div className="flex justify-between items-center">
                  <div>
                    <span className="font-bold">₹{p.price}</span>
                    {p.discount > 0 && (
                      <span className="text-secondary text-xs line-through ml-1">₹{p.originalPrice}</span>
                    )}
                  </div>
                  <button className="text-accent-pink text-sm font-bold">View Detail</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetailPage;

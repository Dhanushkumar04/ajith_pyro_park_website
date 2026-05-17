import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, ShoppingCart, Plus, Minus, ArrowRight } from 'lucide-react';

const ProductsPage = ({ onNavigate, onAddToCart, setSelectedProduct, activeCategory, onCategoryChange, products, globalSearch, cart, onUpdateQty }) => {
  const [searchQuery, setSearchQuery] = useState(globalSearch || '');
  const [sortBy, setSortBy] = useState('price-low');
  const [activeProductId, setActiveProductId] = useState(null);

  // Update local search when global search changes
  React.useEffect(() => {
    if (globalSearch) setSearchQuery(globalSearch);
  }, [globalSearch]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (activeCategory !== 'All Products') {
      result = result.filter(p =>
        p.category.toLowerCase().includes(activeCategory.toLowerCase()) ||
        activeCategory.toLowerCase().includes(p.category.toLowerCase()) ||
        (activeCategory === 'Sky Wonders' && (p.category.includes('SKY') || p.category.includes('ROCKET'))) ||
        (activeCategory === 'Premium Crackers' && p.category.includes('CRACKERS'))
      );
    }

    if (searchQuery) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.nameTamil.includes(searchQuery) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'discount') {
      result.sort((a, b) => b.discount - a.discount);
    }

    return result;
  }, [activeCategory, searchQuery, sortBy]);

  const getProductQuantity = (productId) => {
    const cartItem = cart.find(item => item.product.id === productId);
    return cartItem ? cartItem.quantity : 0;
  };

  const handleAddToCart = (product, e) => {
    e.stopPropagation();
    onAddToCart(product);
    setActiveProductId(product.id);
  };

  const handleIncreaseQty = (productId, e) => {
    e.stopPropagation();
    const currentQty = getProductQuantity(productId);
    onUpdateQty(productId, currentQty + 1);
  };

  const handleDecreaseQty = (productId, e) => {
    e.stopPropagation();
    const currentQty = getProductQuantity(productId);
    if (currentQty > 1) {
      onUpdateQty(productId, currentQty - 1);
    } else {
      onUpdateQty(productId, 0);
      setActiveProductId(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-bold mb-2">Our Collection</h1>
          <p className="text-secondary">Showing {filteredProducts.length} products</p>
        </div>

        <div className="flex flex-col sm:flex-row w-full lg:w-auto gap-3 sm:gap-4">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={18} />
            <input
              type="text"
              placeholder="Search fireworks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 sm:py-3 focus:outline-none focus:border-accent-pink w-full sm:w-64 text-sm sm:text-base transition-all"
            />
          </div>
          <div className="relative">
            <SlidersHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={18} />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-xl pl-10 pr-8 py-2.5 sm:py-3 focus:outline-none focus:border-accent-pink appearance-none text-sm sm:text-base w-full transition-all cursor-pointer"
            >
              <option value="price-low" className="bg-[#0a0a1a]">Price: Low to High</option>
              <option value="price-high" className="bg-[#0a0a1a]">Price: High to Low</option>
              <option value="discount" className="bg-[#0a0a1a]">Highest Discount</option>
            </select>
          </div>
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8">
          {filteredProducts.map((product) => {
            const quantity = getProductQuantity(product.id);
            const isActive = activeProductId === product.id || quantity > 0;

            return (
              <div
                key={product.id}
                className="glass-card rich-card p-3 sm:p-4 group cursor-pointer flex flex-col h-full"
                onClick={() => {
                  setSelectedProduct(product);
                  onNavigate('product-detail');
                }}
              >
                <div className="relative aspect-square rounded-xl overflow-hidden mb-3 sm:mb-4 bg-white/5 p-2 sm:p-4 flex items-center justify-center">
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-500"
                  />
                  {product.discount > 0 && (
                    <div className="absolute top-1 right-1 sm:top-2 sm:right-2 bg-accent-gold text-black text-[9px] sm:text-[10px] font-bold px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-full shadow-lg">
                      {product.discount}% OFF
                    </div>
                  )}
                </div>
                <div className="space-y-1 mb-3 sm:mb-4 flex-grow">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-sm sm:text-lg leading-tight line-clamp-2">{product.name}</h3>
                  </div>
                  <p className="text-accent-gold text-[10px] sm:text-xs font-medium">{product.nameTamil}</p>
                  <p className="text-secondary text-[9px] sm:text-[10px] uppercase tracking-wider">{product.category}</p>
                </div>
                <div className="flex items-center justify-between mt-auto pt-2 sm:pt-4 border-t border-white/5 gap-1 sm:gap-2">
                  <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-baseline">
                    <span className="text-base sm:text-xl font-bold text-white leading-none">₹{product.price}</span>
                    {product.discount > 0 && (
                      <span className="text-secondary text-[9px] sm:text-xs line-through sm:ml-2 mt-0.5 sm:mt-0">₹{product.originalPrice}</span>
                    )}
                  </div>
                  {!isActive ? (
                    <button
                      onClick={(e) => handleAddToCart(product, e)}
                      className="btn-primary btn-cart-icon p-1.5 sm:p-2 rounded-lg sm:rounded-xl flex-shrink-0"
                    >
                      <ArrowRight className="w-4 h-4 sm:w-[16px] sm:h-[16px]" />
                    </button>
                  ) : (
                    <div className="flex items-center gap-0.5 sm:gap-1 bg-white/5 rounded-lg p-0.5 sm:p-1 border border-white/10 flex-shrink-0">
                      <button
                        onClick={(e) => handleDecreaseQty(product.id, e)}
                        className="p-1 hover:bg-white/10 rounded-md transition-colors"
                      >
                        <Minus className="w-3 h-3 sm:w-[14px] sm:h-[14px]" />
                      </button>
                      <span className="font-bold w-4 sm:w-6 text-center text-xs sm:text-sm">{quantity}</span>
                      <button
                        onClick={(e) => handleIncreaseQty(product.id, e)}
                        className="p-1 hover:bg-white/10 rounded-md transition-colors"
                      >
                        <Plus className="w-3 h-3 sm:w-[14px] sm:h-[14px]" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20 glass-card rich-card">
          <p className="text-secondary text-lg">No products found matching your search.</p>
          <button
            onClick={() => { setSearchQuery(''); onCategoryChange('All Products'); }}
            className="mt-4 text-accent-pink font-semibold hover:underline"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductsPage;
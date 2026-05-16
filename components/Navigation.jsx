import React, { useState } from 'react';
import { ShoppingCart, Search, Menu, X } from 'lucide-react';

const Navigation = ({ cartCount, onNavigate, activeCategory, onCategoryChange, onSearch }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [searchVal, setSearchVal] = useState('');
  const categories = ["All Products", "Sky Wonders", "Premium Crackers", "Sparklers", "Fountain", "Shots", "Gift Boxes"];

  return (
    <nav className="sticky top-0 z-50 w-full glass-card rounded-none border-t-0 border-x-0 bg-opacity-80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div
            className="flex-shrink-0 flex items-center cursor-pointer"
            onClick={() => onNavigate('home')}
          >
            <h1 className="text-2xl font-bold bg-gradient-to-r from-accent-pink to-accent-gold bg-clip-text text-transparent">
              Ajith Pyro Parks
            </h1>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
            <button onClick={() => onNavigate('products')} className="hover:text-accent-pink transition-colors">Collections</button>
            <button onClick={() => onNavigate('gallery')} className="hover:text-accent-pink transition-colors">Gallery</button>
            <button onClick={() => onNavigate('about-store')} className="hover:text-accent-pink transition-colors">About Store</button>
          </div>

          {/* Right Icons */}
          <div className="flex items-center space-x-4">
            <div className={`flex items-center transition-all duration-300 overflow-hidden ${isSearchExpanded ? 'w-48 sm:w-64' : 'w-0'}`}>
              <input
                type="text"
                placeholder="Search category/product..."
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    onSearch(searchVal);
                    setIsSearchExpanded(false);
                    setSearchVal('');
                  }
                }}
                className="bg-white/5 border border-white/10 rounded-full pl-4 pr-10 py-1.5 text-xs focus:outline-none focus:border-accent-pink w-full"
              />

            </div>
            <button
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
              onClick={() => setIsSearchExpanded(!isSearchExpanded)}
            >
              <Search size={20} className="text-white/80" />
            </button>
            <button
              className="p-2 hover:bg-white/10 rounded-full transition-colors relative"
              onClick={() => onNavigate('cart')}
            >
              <ShoppingCart size={20} className="text-white/80" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent-pink text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-primary-dark">
                  {cartCount}
                </span>
              )}
            </button>
            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 hover:bg-white/10 rounded-full"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Category Pill Bar (Desktop & Mobile) */}
        <div className="border-t border-white/10 py-3 overflow-x-auto no-scrollbar flex space-x-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                onCategoryChange(cat);
                onNavigate('products');
              }}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-300 ${activeCategory === cat
                ? 'bg-accent-pink text-white shadow-[0_0_15px_rgba(255,0,110,0.4)]'
                : 'bg-white/5 hover:bg-white/10 text-white/70'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      {isMenuOpen && (
        <div className="md:hidden glass-card rounded-none border-0 absolute top-full left-0 w-full py-6 px-4 space-y-4 animate-fade-in">
          <button onClick={() => { onNavigate('products'); setIsMenuOpen(false); }} className="block w-full text-left py-2 text-lg hover:text-accent-pink transition-colors border-b border-white/5">Collections</button>
          <button onClick={() => { onNavigate('gallery'); setIsMenuOpen(false); }} className="block w-full text-left py-2 text-lg hover:text-accent-pink transition-colors border-b border-white/5">Gallery</button>
          <button onClick={() => { onNavigate('about-store'); setIsMenuOpen(false); }} className="block w-full text-left py-2 text-lg hover:text-accent-pink transition-colors">About Store</button>
        </div>
      )}
    </nav>
  );
};

export default Navigation;

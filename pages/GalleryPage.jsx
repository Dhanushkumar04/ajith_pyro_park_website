import React from 'react';
import productsData from '../data/productsData';

const GalleryPage = () => {
  const products = productsData.products;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in relative">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-accent-pink/10 blur-[100px] rounded-full -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-gold/5 blur-[120px] rounded-full -z-10" />

      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-accent-pink to-accent-gold bg-clip-text text-transparent inline-block">
          Our Product Gallery
        </h1>
        <p className="text-secondary max-w-2xl mx-auto">
          Explore our wide range of premium fireworks through our visual gallery.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <div 
            key={product.id}
            className="glass-card rich-card group hover:scale-[1.02] transition-all duration-300"
          >
            <div className="aspect-square relative overflow-hidden bg-white/5 p-4 flex items-center justify-center">
              <img 
                src={product.image_url || product.image} 
                alt={product.name}
                className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-xs text-accent-gold uppercase tracking-widest">{product.category}</p>
              </div>
            </div>
            <div className="p-4 bg-white/5 border-t border-white/10">
              <h3 className="font-bold text-center text-sm md:text-base truncate">{product.name}</h3>
              <p className="text-accent-gold text-xs text-center mt-1 font-semibold">{product.nameTamil}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GalleryPage;

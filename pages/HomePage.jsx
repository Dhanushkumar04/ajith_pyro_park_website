import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight as ChevronRightIcon, ShoppingCart, Plus, Minus } from 'lucide-react';

const slides = [
  {
    image: '/images/background-1.avif',
    badge: "SIVAKASI'S FINEST · EST. 2023",
    title: 'Ajith Pyro Parks',
    highlight: 'Explore 500+ Varieties of Crackers',
    subtitle: "From sky-bursting aerial shells to sparkling ground chakras — celebrate every moment with India's most trusted fireworks store.",
    accent: 'from-amber-400 via-orange-400 to-rose-500',
  },
  {
    image: '/images/background-2.jpg',
    badge: 'UP TO 60% OFF · FACTORY DIRECT',
    title: 'Premium at Every Price',
    highlight: 'Wholesale Rates, Retail Quality',
    subtitle: 'Sourced directly from PESO-licensed manufacturers in Sivakasi. No middlemen — pure savings delivered straight to your doorstep.',
    accent: 'from-yellow-300 via-amber-400 to-orange-500',
  },
  {
    image: '/images/background-3.jpg',
    badge: 'DIWALI · WEDDINGS · NEW YEAR',
    title: 'Light Every Occasion',
    highlight: 'Crackers for Every Celebration',
    subtitle: 'Gift boxes, fancy crackers, sparklers, sky shots and grand combo packs — curated for Diwali, weddings, and every grand celebration.',
    accent: 'from-fuchsia-400 via-pink-400 to-rose-400',
  },
];

const DURATION = 5000;

/* Pre-computed particle positions so they never re-randomize on re-render */
const PARTICLES = [
  { size: 5, left: 8, top: 15, delay: 0, dur: 4.2 },
  { size: 4, left: 22, top: 70, delay: 1.1, dur: 3.5 },
  { size: 7, left: 38, top: 30, delay: 0.5, dur: 5.0 },
  { size: 3, left: 55, top: 85, delay: 2.0, dur: 3.8 },
  { size: 6, left: 70, top: 10, delay: 0.8, dur: 4.7 },
  { size: 4, left: 82, top: 55, delay: 1.5, dur: 3.2 },
  { size: 5, left: 92, top: 75, delay: 0.3, dur: 5.5 },
  { size: 3, left: 15, top: 45, delay: 2.5, dur: 4.0 },
  { size: 6, left: 48, top: 60, delay: 1.8, dur: 3.7 },
  { size: 4, left: 63, top: 25, delay: 0.7, dur: 4.9 },
  { size: 5, left: 75, top: 90, delay: 1.3, dur: 3.3 },
  { size: 3, left: 30, top: 5, delay: 2.2, dur: 5.1 },
  { size: 7, left: 5, top: 80, delay: 0.9, dur: 4.4 },
  { size: 4, left: 88, top: 35, delay: 1.6, dur: 3.6 },
  { size: 5, left: 42, top: 95, delay: 0.4, dur: 4.8 },
  { size: 3, left: 58, top: 48, delay: 2.8, dur: 3.9 },
];

const HomePage = ({ onNavigate, onAddToCart, setSelectedProduct, products, cart, onUpdateQty }) => {
  const featuredProducts = products.slice(0, 8);
  const [current, setCurrent] = useState(0);
  const [prevSlide, setPrevSlide] = useState(null);
  const [fading, setFading] = useState(false);
  const [activeProductId, setActiveProductId] = useState(null);
  const timerRef = useRef(null);

  const startTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => advance(1), DURATION);
  };

  const advance = (dir) => {
    if (fading) return;
    setCurrent(cur => {
      const next = (cur + dir + slides.length) % slides.length;
      setPrevSlide(cur);
      setFading(true);
      setTimeout(() => { setPrevSlide(null); setFading(false); }, 900);
      return next;
    });
  };

  useEffect(() => {
    startTimer();
    return () => clearInterval(timerRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePrev = () => { advance(-1); startTimer(); };
  const handleNext = () => { advance(1); startTimer(); };
  const handleDot = (i) => {
    if (i === current || fading) return;
    setPrevSlide(current);
    setFading(true);
    setCurrent(i);
    setTimeout(() => { setPrevSlide(null); setFading(false); }, 900);
    startTimer();
  };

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

  const slide = slides[current];

  return (
    <div className="space-y-20 animate-fade-in">

      {/* ════════════════ HERO SLIDESHOW ════════════════ */}
      <section
        className="relative flex items-center justify-center overflow-hidden w-full"
        style={{ height: '88vh', minHeight: '540px' }}
      >

        {/* ── All slide images stacked (always rendered, opacity controls visibility) ── */}
        {slides.map((s, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-1000 ease-in-out overflow-hidden"
            style={{
              zIndex: i === current ? 2 : 1,
              opacity: i === current ? 1 : 0,
              pointerEvents: 'none',
            }}
          >
            <img
              src={s.image}
              alt={s.title}
              className={`w-full h-full object-cover transition-transform duration-[10000ms] ease-linear ${i === current ? 'scale-110' : 'scale-100'}`}
              style={{ filter: 'brightness(0.55) saturate(1.1)' }}
            />
          </div>
        ))}

        {/* Dark radial + gradient overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            zIndex: 3,
            background: [
              'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(0,0,0,0) 0%, rgba(5,5,20,0.25) 100%)',
              'linear-gradient(to bottom, rgba(5,5,20,0.50) 0%, rgba(5,5,20,0.02) 45%, rgba(5,5,20,0.55) 100%)',
            ].join(', '),
          }}
        />

        {/* Floating shimmer particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 4 }}>
          {PARTICLES.map((p, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-amber-300 animate-float"
              style={{
                width: p.size,
                height: p.size,
                left: `${p.left}%`,
                top: `${p.top}%`,
                opacity: 0.18,
                animationDelay: `${p.delay}s`,
                animationDuration: `${p.dur}s`,
              }}
            />
          ))}
        </div>

        {/* ── Slide Content (key=current forces fresh mount → triggers CSS animation) ── */}
        <div
          key={current}
          className="relative text-center px-6 max-w-5xl mx-auto w-full"
          style={{ zIndex: 5, animation: 'heroFadeUp 0.75s cubic-bezier(0.22,1,0.36,1) both' }}
        >
          {/* Badge */}
          <div className="flex justify-center mb-6">
            <span
              className="inline-block px-5 py-1.5 rounded-full text-amber-300 text-xs sm:text-sm font-bold tracking-widest uppercase"
              style={{
                background: 'rgba(251,191,36,0.08)',
                border: '1px solid rgba(251,191,36,0.30)',
              }}
            >
              {slide.badge}
            </span>
          </div>

          {/* Main Title */}
          <h1
            className={`text-4xl sm:text-5xl md:text-7xl font-extrabold mb-4 leading-tight bg-gradient-to-r ${slide.accent} bg-clip-text text-transparent`}
          >
            {slide.title}
          </h1>

          {/* Slide Headline */}
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-5 leading-snug">
            {slide.highlight}
          </h2>

          {/* Subtitle */}
          <p className="text-white/60 text-sm sm:text-base md:text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
            {slide.subtitle}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onNavigate('products')}
              className="btn-primary px-8 py-4 text-base font-bold w-full sm:w-auto flex items-center justify-center gap-2"
              style={{ boxShadow: '0 0 28px rgba(255,0,110,0.22)' }}
            >
              Shop Collection <ArrowRight size={18} />
            </button>
            <button
              onClick={() => onNavigate('about-store')}
              className="glass-card px-8 py-4 text-base font-semibold w-full sm:w-auto hover:bg-white/10 transition-all"
            >
              About Our Store
            </button>
          </div>
        </div>

        {/* ── Arrow Buttons ── */}
        <button
          onClick={handlePrev}
          aria-label="Previous"
          className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-white backdrop-blur-sm transition-all hover:scale-110"
          style={{ zIndex: 6, background: 'rgba(0,0,0,0.40)', border: '1px solid rgba(255,255,255,0.12)' }}
        >
          <ChevronLeft size={22} />
        </button>
        <button
          onClick={handleNext}
          aria-label="Next"
          className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-white backdrop-blur-sm transition-all hover:scale-110"
          style={{ zIndex: 6, background: 'rgba(0,0,0,0.40)', border: '1px solid rgba(255,255,255,0.12)' }}
        >
          <ChevronRightIcon size={22} />
        </button>

        {/* ── Dot Indicators ── */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2.5" style={{ zIndex: 6 }}>
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => handleDot(i)}
              aria-label={`Slide ${i + 1}`}
              className="rounded-full transition-all duration-500"
              style={{
                height: '8px',
                width: i === current ? '28px' : '8px',
                background: i === current
                  ? 'linear-gradient(to right,#fbbf24,#f43f5e)'
                  : 'rgba(255,255,255,0.28)',
              }}
            />
          ))}
        </div>

        {/* ── Progress bar ── */}
        <div
          className="absolute bottom-0 left-0 h-[3px] pointer-events-none"
          style={{
            zIndex: 6,
            width: `${((current + 1) / slides.length) * 100}%`,
            background: 'linear-gradient(to right,#fbbf24,#f43f5e,#a855f7)',
            transition: 'width 0.6s ease',
          }}
        />


      </section>

      {/* ════════════════ FEATURED PRODUCTS ════════════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8 sm:mb-12">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-2 sm:mb-4">Featured Collection</h2>
            <p className="text-xs sm:text-sm text-secondary">Handpicked favorites for your special events</p>
          </div>
          <button
            onClick={() => onNavigate('products')}
            className="text-xs sm:text-sm text-accent-pink font-semibold flex items-center gap-1 sm:gap-2 hover:gap-2 sm:hover:gap-3 transition-all"
          >
            View All <ArrowRight size={16} className="sm:w-[18px] sm:h-[18px]" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8">
          {featuredProducts.map((product) => {
            const quantity = getProductQuantity(product.id);
            const isActive = activeProductId === product.id || quantity > 0;

            return (
              <div
                key={product.id}
                className="glass-card rich-card p-3 sm:p-4 group cursor-pointer flex flex-col"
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
                  <h3 className="font-bold text-sm sm:text-lg leading-tight line-clamp-2">{product.name}</h3>
                  <p className="text-accent-gold text-[10px] sm:text-xs font-medium">{product.nameTamil}</p>
                </div>
                <div className="flex items-center justify-between gap-1 sm:gap-2 mt-auto pt-2 sm:pt-4 border-t border-white/5">
                  <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-baseline">
                    <span className="text-base sm:text-xl font-bold text-white leading-none">₹{product.price}</span>
                    {product.discount > 0 && (
                      <span className="text-secondary text-[9px] sm:text-xs line-through sm:ml-2 mt-0.5 sm:mt-0">₹{product.originalPrice}</span>
                    )}
                  </div>
                  {!isActive ? (
                    <button
                      onClick={(e) => handleAddToCart(product, e)}
                      className="btn-primary btn-cart-icon p-1.5 sm:p-2 rounded-lg flex-shrink-0 hover:shadow-[0_0_15px_rgba(255,0,110,0.4)] transition-all"
                    >
                      <ArrowRight className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                    </button>
                  ) : (
                    <div className="flex items-center gap-1 bg-white/5 rounded-lg p-1 border border-white/10 flex-shrink-0">
                      <button
                        onClick={(e) => handleDecreaseQty(product.id, e)}
                        className="p-1 hover:bg-white/10 rounded-md transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="font-bold w-6 text-center text-sm">{quantity}</span>
                      <button
                        onClick={(e) => handleIncreaseQty(product.id, e)}
                        className="p-1 hover:bg-white/10 rounded-md transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
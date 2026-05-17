import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderSuccessPage from './pages/OrderSuccessPage';
import GalleryPage from './pages/GalleryPage';
import AboutStorePage from './pages/AboutStorePage';
import productsData from './data/productsData';
import './styles/global.css';

const App = () => {
  const products = productsData.products;

  // State
  const [currentPage, setCurrentPage] = useState('home');
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('app_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All Products');
  const [orderData, setOrderData] = useState(null);
  const [globalSearch, setGlobalSearch] = useState('');

  // Dynamically load Razorpay Script safely on Mount
  useEffect(() => {
    const script = document.createElement('script');
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  // Sync cart with localStorage
  useEffect(() => {
    localStorage.setItem('app_cart', JSON.stringify(cart));
  }, [cart]);

  // Handlers
  const navigateTo = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => String(item.product.id) === String(product.id));
      if (existing) {
        return prev.map(item =>
          String(item.product.id) === String(product.id)
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => String(item.product.id) !== String(productId)));
  };

  const updateQty = (productId, qty) => {
    if (qty < 1) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => prev.map(item =>
      String(item.product.id) === String(productId) ? { ...item, quantity: Number(qty) } : item
    ));
  };

  const placeOrder = async (data) => {
    if (data.paymentMethod === 'cod') {
      const mockOrderId = 'ORD' + Math.random().toString(36).substr(2, 9).toUpperCase();
      const finalOrder = {
        orderId: mockOrderId,
        items: cart,
        total: data.amount,
        address: data.address,
        paymentMethod: 'COD'
      };
      setOrderData(finalOrder);
      setCart([]);
      navigateTo('success');
      return;
    }

    // Razorpay Integration
    try {
      const response = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: data.amount }),
      });
      const order = await response.json();

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_placeholder',
        amount: order.amount,
        currency: order.currency,
        name: "Ajith Pyro Parks",
        description: "Premium Fireworks Purchase",
        order_id: order.orderId,
        handler: async function (response) {
          const verifyRes = await fetch('/api/verify-payment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature
            }),
          });

          const result = await verifyRes.json();
          if (result.success) {
            const finalOrder = {
              orderId: response.razorpay_order_id,
              items: cart,
              total: data.amount,
              address: data.address,
              paymentMethod: 'Razorpay'
            };
            setOrderData(finalOrder);
            setCart([]);
            navigateTo('success');
          } else {
            alert("Payment verification failed. Please contact support.");
          }
        },
        prefill: {
          name: data.address.name,
          email: data.address.email,
          contact: data.address.phone
        },
        theme: {
          color: "#ff006e"
        },
        modal: {
          ondismiss: function () {
            console.log('Payment modal closed');
          }
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error("Order creation failed", error);
      alert("Something went wrong. Please try again.");
    }
  };

  // Render Page
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={navigateTo} onAddToCart={addToCart} setSelectedProduct={setSelectedProduct} products={products} cart={cart} onUpdateQty={updateQty} />;
      case 'products':
        return (
          <ProductsPage
            onNavigate={navigateTo}
            onAddToCart={addToCart}
            setSelectedProduct={setSelectedProduct}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            products={products}
            globalSearch={globalSearch}
            cart={cart}
            onUpdateQty={updateQty}
          />
        );
      case 'product-detail':
        return <ProductDetailPage product={selectedProduct} onNavigate={navigateTo} onAddToCart={addToCart} setSelectedProduct={setSelectedProduct} products={products} cart={cart} onUpdateQty={updateQty} />;
      case 'cart':
        return <CartPage cart={cart} onUpdateQty={updateQty} onRemove={removeFromCart} onNavigate={navigateTo} />;
      case 'checkout':
        return <CheckoutPage cart={cart} onNavigate={navigateTo} onPlaceOrder={placeOrder} />;
      case 'success':
        return <OrderSuccessPage orderData={orderData} onNavigate={navigateTo} />;
      case 'gallery':
        return <GalleryPage />;
      case 'about-store':
        return <AboutStorePage />;
      default:
        return <HomePage onNavigate={navigateTo} onAddToCart={addToCart} setSelectedProduct={setSelectedProduct} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
        onNavigate={navigateTo}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        onSearch={(query) => {
          setGlobalSearch(query);
          setActiveCategory('All Products');
          navigateTo('products');
        }}
      />

      <main className="flex-grow">
        {renderPage()}
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
};

export default App;
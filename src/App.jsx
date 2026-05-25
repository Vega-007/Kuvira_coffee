import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import TrustSection from './components/TrustSection';
import BrewGuide from './components/BrewGuide';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import { Sparkles, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PRODUCTS = [
  {
    id: 'kvr-sig',
    title: 'Kuvira Signature Roast',
    roastName: 'Signature Blend',
    roastLevel: 4,
    weight: '250g',
    price: 749,
    rating: 4.9,
    tastingNotes: 'Dark Chocolate, Roasted Almond, Caramel undertones',
    image: '/images/product-signature.png',
  },
  {
    id: 'kvr-esp',
    title: 'Artisanal Espresso Blend',
    roastName: 'Espresso Special',
    roastLevel: 5,
    weight: '250g',
    price: 799,
    rating: 4.8,
    tastingNotes: 'Strong cocoa, brown sugar, creamy finish',
    image: '/images/product-espresso.png',
  },
  {
    id: 'kvr-res',
    title: 'Single-Origin Reserve',
    roastName: 'Limited Lot',
    roastLevel: 3,
    weight: '250g',
    price: 949,
    rating: 5.0,
    tastingNotes: 'Floral jasmine, bright citrus, wild honey',
    image: '/images/product-reserve.png',
  },
];

export default function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '' });

  // Helper to show visual toast alert
  const triggerToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: '' }), 3000);
  };

  const handleAddToCart = (product, silenceDrawer = false) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });

    triggerToast(`Added ${product.title} to cart`);
    
    // Auto-open drawer if not buying now
    if (!silenceDrawer) {
      setTimeout(() => {
        setIsCartOpen(true);
      }, 300);
    }
  };

  const handleBuyNow = (product) => {
    // Check if already in cart
    const inCart = cart.some((item) => item.id === product.id);
    if (!inCart) {
      handleAddToCart(product, true);
    }
    
    // Instantly close cart drawer and open checkout modal
    setIsCartOpen(false);
    setTimeout(() => {
      setIsCheckoutOpen(true);
    }, 100);
  };

  const handleUpdateQuantity = (id, newQty) => {
    if (newQty <= 0) {
      handleRemoveItem(id);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) => (item.id === id ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveItem = (id) => {
    const removedItem = cart.find((item) => item.id === id);
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
    if (removedItem) {
      triggerToast(`Removed ${removedItem.title} from cart`);
    }
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const totalItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Scroll utilities
  const handleScrollToShop = () => {
    const element = document.getElementById('shop');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToStory = () => {
    const element = document.getElementById('story');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#121212] text-[#F5F5F7] font-sans antialiased">
      {/* Navigation */}
      <Navbar cartCount={totalItemsCount} onCartOpen={() => setIsCartOpen(true)} />

      {/* Hero Section */}
      <Hero onExploreClick={handleScrollToShop} onStoryClick={handleScrollToStory} />

      {/* Featured Collection Section */}
      <section id="shop" className="py-24 max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="text-left space-y-4">
            <span className="text-gold uppercase tracking-[0.25em] text-xs font-semibold block">
              Curated Blends
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-cream tracking-wide">
              Featured Collection
            </h2>
            <div className="w-16 h-[1px] bg-gold"></div>
          </div>
          <div className="text-left">
            <p className="text-sm text-warm-gray max-w-md font-light">
              Slow-roasted to absolute perfection. Delivered in custom resealable valved pouches to guarantee roasting-room freshness.
            </p>
          </div>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
              onBuyNow={handleBuyNow}
            />
          ))}
        </div>
      </section>

      {/* Trust Guarantee Section */}
      <TrustSection />

      {/* Brew Guide Section */}
      <BrewGuide />

      {/* Testimonials & Community Section */}
      <Testimonials />

      {/* Footer Section */}
      <Footer />

      {/* Cart Slider Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => {
          setIsCartOpen(false);
          setTimeout(() => setIsCheckoutOpen(true), 200);
        }}
      />

      {/* Razorpay Simulation Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cart}
        onClearCart={handleClearCart}
      />

      {/* Floating Micro-Notification Toast */}
      <AnimatePresence>
        {toast.show && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 flex items-center space-x-3 bg-espresso border border-gold/30 px-5 py-4 rounded-lg shadow-2xl backdrop-blur-md"
          >
            <Sparkles size={16} className="text-gold animate-pulse" />
            <span className="text-xs font-sans text-cream font-medium tracking-wide">
              {toast.message}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

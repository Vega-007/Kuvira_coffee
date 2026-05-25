import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShieldCheck } from 'lucide-react';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}) {
  // Calculations
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const deliveryFee = subtotal > 1500 ? 0 : 99; // Free delivery above 1500
  const estimatedTax = Math.round(subtotal * 0.18); // 18% GST standard
  const grandTotal = subtotal + deliveryFee + estimatedTax;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#000]/60 backdrop-blur-sm z-50 transition-all duration-300"
          />

          {/* Drawer Body */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md glass-drawer shadow-2xl z-50 flex flex-col h-full text-left"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-serif font-bold text-cream tracking-wide">
                  Shopping Cart
                </h2>
                <p className="text-xs text-warm-gray mt-0.5">
                  {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} selected
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-full text-warm-gray hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                aria-label="Close Cart"
              >
                <X size={20} />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-grow overflow-y-auto p-6 space-y-6">
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                  <div className="w-16 h-16 bg-[#1A120B] rounded-full border border-gold/10 flex items-center justify-center text-gold opacity-60">
                    <Trash2 size={24} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-cream">Your cart is empty</h3>
                    <p className="text-xs text-warm-gray mt-1 max-w-[240px]">
                      Explore our premium artisan collection to add freshly roasted blends.
                    </p>
                  </div>
                  <button
                    onClick={onClose}
                    className="px-6 py-2.5 bg-gold/10 hover:bg-gold/20 text-gold text-xs uppercase tracking-widest font-semibold rounded border border-gold/20 transition-all duration-300 cursor-pointer"
                  >
                    Back to shop
                  </button>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center space-x-4 pb-6 border-b border-white/5"
                  >
                    {/* Thumbnail */}
                    <div className="w-16 h-16 rounded bg-[#17110A] border border-white/5 flex-shrink-0 overflow-hidden flex items-center justify-center">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-grow space-y-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="text-sm font-medium text-cream leading-tight">
                            {item.title}
                          </h4>
                          <span className="text-[10px] text-gold uppercase tracking-wider">
                            {item.weight}
                          </span>
                        </div>
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="text-warm-gray hover:text-red-400 transition-colors cursor-pointer"
                          aria-label="Remove item"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>

                      {/* Quantity & Price */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center border border-white/10 rounded">
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            className="px-2 py-1 text-warm-gray hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus size={10} />
                          </button>
                          <span className="px-2.5 text-xs text-cream font-medium">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="px-2 py-1 text-warm-gray hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus size={10} />
                          </button>
                        </div>
                        <span className="text-sm font-serif font-medium text-white">
                          ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Cart Summary */}
            {cartItems.length > 0 && (
              <div className="p-6 bg-[#1A120B]/90 border-t border-gold/15 space-y-4">
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-warm-gray">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-warm-gray">
                    <span>Delivery</span>
                    <span>
                      {deliveryFee === 0 ? (
                        <span className="text-green-400 uppercase tracking-widest font-semibold">
                          Free
                        </span>
                      ) : (
                        `₹${deliveryFee}`
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between text-warm-gray">
                    <span>Estimated Tax (GST 18%)</span>
                    <span>₹{estimatedTax.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="border-t border-white/5 my-3"></div>
                  <div className="flex justify-between text-cream font-serif text-lg font-bold">
                    <span>Grand Total</span>
                    <span className="text-gold">₹{grandTotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={onCheckout}
                    className="w-full py-4 bg-gold hover:bg-gold-dark text-charcoal font-sans font-semibold tracking-widest uppercase text-xs transition-all duration-300 rounded shadow-lg shadow-gold/10 hover:shadow-gold/20 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer flex items-center justify-center space-x-2"
                  >
                    <span>Proceed to Checkout</span>
                  </button>

                  <div className="flex items-center justify-center space-x-1.5 text-[10px] text-warm-gray font-mono">
                    <ShieldCheck size={12} className="text-gold" />
                    <span>Secure payments powered by Razorpay (integration ready)</span>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

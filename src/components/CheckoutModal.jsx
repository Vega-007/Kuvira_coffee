import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, CreditCard, Sparkles, CheckCircle2, RotateCw } from 'lucide-react';

export default function CheckoutModal({ isOpen, onClose, cartItems, onClearCart }) {
  const [step, setStep] = useState('form'); // form, processing, success
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zip: '',
  });
  const [orderId, setOrderId] = useState('');

  // Calculations
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const deliveryFee = subtotal > 1500 ? 0 : 99;
  const estimatedTax = Math.round(subtotal * 0.18);
  const grandTotal = subtotal + deliveryFee + estimatedTax;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // basic validation
    if (!formData.name || !formData.email || !formData.phone || !formData.address) {
      alert('Please fill out all required fields.');
      return;
    }
    
    // Proceed to processing
    setStep('processing');
    
    // Simulate Razorpay payment gateway response
    setTimeout(() => {
      // Generate a random order ID
      const generatedId = 'KVR-' + Math.floor(100000 + Math.random() * 900000);
      setOrderId(generatedId);
      setStep('success');
    }, 2500);
  };

  const handleSuccessClose = () => {
    onClearCart();
    setStep('form');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          {/* Backdrop Blur */}
          <div
            onClick={step !== 'processing' ? onClose : undefined}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <div
            className="relative w-full max-w-4xl glass-card rounded-2xl overflow-hidden shadow-2xl border border-gold/15 bg-charcoal/95 z-10 flex flex-col md:flex-row my-8"
            style={{ maxHeight: '90vh' }}
          >
            {/* Close Button */}
            {step !== 'processing' && (
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-1.5 rounded-full text-warm-gray hover:text-white hover:bg-white/5 transition-all z-20 cursor-pointer"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            )}

            {step === 'form' && (
              <>
                {/* Left: Checkout Form */}
                <div className="flex-1 p-6 md:p-10 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 20px)' }}>
                  <div className="flex items-center space-x-2 mb-6">
                    <span className="text-gold"><ShieldCheck size={20} /></span>
                    <h2 className="text-xl md:text-2xl font-serif font-bold text-cream tracking-wide">
                      Secure Checkout
                    </h2>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4 text-left">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-warm-gray mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="w-full bg-[#1A120B]/50 border border-gold/10 rounded px-4 py-2.5 text-cream text-sm focus:outline-none focus:border-gold transition-colors font-sans"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] uppercase tracking-wider text-warm-gray mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="john@example.com"
                          className="w-full bg-[#1A120B]/50 border border-gold/10 rounded px-4 py-2.5 text-cream text-sm focus:outline-none focus:border-gold transition-colors font-sans"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] uppercase tracking-wider text-warm-gray mb-1">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full bg-[#1A120B]/50 border border-gold/10 rounded px-4 py-2.5 text-cream text-sm focus:outline-none focus:border-gold transition-colors font-sans"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-warm-gray mb-1">
                        Shipping Address *
                      </label>
                      <input
                        type="text"
                        name="address"
                        required
                        value={formData.address}
                        onChange={handleInputChange}
                        placeholder="Apartment, Street Address"
                        className="w-full bg-[#1A120B]/50 border border-gold/10 rounded px-4 py-2.5 text-cream text-sm focus:outline-none focus:border-gold transition-colors font-sans"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] uppercase tracking-wider text-warm-gray mb-1">
                          City *
                        </label>
                        <input
                          type="text"
                          name="city"
                          required
                          value={formData.city}
                          onChange={handleInputChange}
                          placeholder="Mumbai"
                          className="w-full bg-[#1A120B]/50 border border-gold/10 rounded px-4 py-2.5 text-cream text-sm focus:outline-none focus:border-gold transition-colors font-sans"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] uppercase tracking-wider text-warm-gray mb-1">
                          ZIP / Postal Code *
                        </label>
                        <input
                          type="text"
                          name="zip"
                          required
                          value={formData.zip}
                          onChange={handleInputChange}
                          placeholder="400001"
                          className="w-full bg-[#1A120B]/50 border border-gold/10 rounded px-4 py-2.5 text-cream text-sm focus:outline-none focus:border-gold transition-colors font-sans"
                        />
                      </div>
                    </div>

                    {/* Payment Simulation Section */}
                    <div className="pt-4 border-t border-white/5 space-y-3">
                      <span className="block text-[11px] uppercase tracking-wider text-warm-gray">
                        Payment Mode
                      </span>
                      <div className="flex items-center space-x-3 p-3 bg-gold/5 border border-gold/20 rounded">
                        <CreditCard size={18} className="text-gold" />
                        <div className="text-left">
                          <span className="block text-xs font-semibold text-white">
                            Razorpay Direct Gateway
                          </span>
                          <span className="block text-[10px] text-warm-gray">
                            Supports UPI, Cards, NetBanking, and Wallets
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 mt-6 bg-gold hover:bg-gold-dark text-charcoal font-sans font-semibold tracking-widest uppercase text-xs transition-all duration-300 rounded shadow-lg shadow-gold/10 hover:shadow-gold/20 cursor-pointer text-center"
                    >
                      Pay ₹{grandTotal.toLocaleString('en-IN')}
                    </button>
                  </form>
                </div>

                {/* Right: Order Summary */}
                <div className="w-full md:w-80 bg-[#1A120B]/70 border-t md:border-t-0 md:border-l border-gold/15 p-6 md:p-8 flex flex-col justify-between overflow-y-auto" style={{ maxHeight: 'calc(90vh - 20px)' }}>
                  <div>
                    <h3 className="text-base font-serif font-bold text-gold tracking-wide mb-6">
                      Order Summary
                    </h3>

                    {/* Summary Items */}
                    <div className="space-y-4 max-h-60 overflow-y-auto pr-1">
                      {cartItems.map((item) => (
                        <div key={item.id} className="flex justify-between items-center text-xs text-left">
                          <div>
                            <span className="text-cream block font-medium">
                              {item.title}
                            </span>
                            <span className="text-[10px] text-warm-gray block mt-0.5">
                              Qty: {item.quantity} × {item.weight}
                            </span>
                          </div>
                          <span className="text-cream font-medium">
                            ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Summary Pricing */}
                  <div className="pt-6 border-t border-white/5 space-y-2.5 text-xs mt-6">
                    <div className="flex justify-between text-warm-gray">
                      <span>Subtotal</span>
                      <span>₹{subtotal.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-warm-gray">
                      <span>Delivery</span>
                      <span>{deliveryFee === 0 ? 'Free' : `₹${deliveryFee}`}</span>
                    </div>
                    <div className="flex justify-between text-warm-gray">
                      <span>GST (18%)</span>
                      <span>₹{estimatedTax.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="border-t border-white/5 my-2"></div>
                    <div className="flex justify-between text-cream font-serif font-bold text-base">
                      <span>Grand Total</span>
                      <span className="text-gold">₹{grandTotal.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>
              </>
            )}

            {step === 'processing' && (
              <div className="w-full p-16 flex flex-col items-center justify-center space-y-6 min-h-[400px]">
                <RotateCw size={44} className="text-gold animate-spin" />
                <div className="space-y-2">
                  <h3 className="text-lg font-serif font-bold text-cream">
                    Connecting to Razorpay...
                  </h3>
                  <p className="text-xs text-warm-gray max-w-sm mx-auto">
                    Please do not close this window or click back. We are securing your connection and verifying your credit limit.
                  </p>
                </div>
                <div className="flex items-center space-x-1.5 text-[10px] text-warm-gray font-mono">
                  <ShieldCheck size={12} className="text-gold" />
                  <span>Razorpay PCI-DSS Compliant Layer</span>
                </div>
              </div>
            )}

            {step === 'success' && (
              <div className="w-full p-12 md:p-16 flex flex-col items-center justify-center text-center space-y-6 min-h-[450px]">
                <span className="text-gold animate-pulse">
                  <CheckCircle2 size={64} className="fill-gold/10" />
                </span>
                
                <div className="space-y-2">
                  <span className="text-gold uppercase tracking-[0.2em] text-[10px] font-semibold block">
                    Order Placed Successfully
                  </span>
                  <h3 className="text-2xl md:text-3xl font-serif font-bold text-cream">
                    Thank You for Your Order!
                  </h3>
                  <p className="text-sm text-warm-gray max-w-md mx-auto pt-1 font-sans">
                    We've received your payment and are getting your beans ready for slow-roasting. A confirmation email with details has been sent to <span className="text-cream font-semibold">{formData.email}</span>.
                  </p>
                </div>

                <div className="bg-[#1A120B] border border-gold/15 rounded-lg px-6 py-4 max-w-xs w-full text-xs font-mono space-y-2">
                  <div className="flex justify-between">
                    <span className="text-warm-gray">Order ID:</span>
                    <span className="text-cream font-bold">{orderId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-warm-gray">Amount Paid:</span>
                    <span className="text-gold font-bold">₹{grandTotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-warm-gray">Status:</span>
                    <span className="text-green-400 font-bold uppercase tracking-wider">Paid</span>
                  </div>
                </div>

                <div className="pt-4 w-full max-w-xs">
                  <button
                    onClick={handleSuccessClose}
                    className="w-full py-3.5 bg-gold hover:bg-gold-dark text-charcoal font-sans font-semibold tracking-widest uppercase text-xs transition-all duration-300 rounded shadow-lg shadow-gold/10 hover:shadow-gold/20 cursor-pointer flex items-center justify-center space-x-2"
                  >
                    <Sparkles size={14} />
                    <span>Continue Shopping</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}

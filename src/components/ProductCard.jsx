import React from 'react';
import { Star, Flame } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProductCard({ product, onAddToCart, onBuyNow }) {
  // Renders a visual roast level indicator (1-5 flame icons)
  const renderRoastLevel = (level) => {
    return (
      <div className="flex items-center space-x-1">
        {[...Array(5)].map((_, i) => (
          <Flame
            key={i}
            size={12}
            className={`${
              i < level ? 'text-gold fill-gold' : 'text-white/10'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className="glass-card flex flex-col rounded-xl overflow-hidden group transition-all duration-500 h-full"
    >
      {/* Product Image */}
      <div className="relative overflow-hidden aspect-square bg-[#17110A] flex items-center justify-center p-4">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Floating badge for rating */}
        <div className="absolute top-4 right-4 bg-[#121212]/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-gold/10 flex items-center space-x-1.5 z-10">
          <Star size={12} className="text-gold fill-gold" />
          <span className="text-[11px] font-semibold text-white tracking-wider">
            {product.rating}
          </span>
        </div>

        {/* Floating badge for Weight */}
        <div className="absolute bottom-4 left-4 bg-charcoal/80 backdrop-blur-md px-2 py-0.5 rounded border border-white/5 text-[10px] uppercase tracking-wider text-warm-gray">
          {product.weight}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-grow text-left space-y-4">
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold font-sans font-medium">
              {product.roastName}
            </span>
            {renderRoastLevel(product.roastLevel)}
          </div>
          <h3 className="text-xl md:text-2xl font-serif font-bold text-cream tracking-wide">
            {product.title}
          </h3>
        </div>

        {/* Tasting Notes */}
        <p className="text-xs text-warm-gray font-sans italic leading-relaxed min-h-[32px]">
          Notes: {product.tastingNotes}
        </p>

        {/* Price Tag */}
        <div className="flex items-baseline space-x-2 pt-2">
          <span className="text-2xl font-serif font-semibold text-white">
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          <span className="text-[10px] text-warm-gray uppercase tracking-widest">
            incl. taxes
          </span>
        </div>

        {/* CTA Actions */}
        <div className="grid grid-cols-2 gap-3 pt-2 mt-auto">
          <button
            onClick={() => onAddToCart(product)}
            className="px-3 py-3 border border-gold/30 hover:border-gold text-cream hover:text-gold text-[10px] font-sans font-semibold tracking-widest uppercase transition-all duration-300 rounded cursor-pointer text-center active:scale-95"
          >
            Add to Cart
          </button>
          
          <button
            onClick={() => onBuyNow(product)}
            className="px-3 py-3 bg-gold hover:bg-gold-dark text-charcoal text-[10px] font-sans font-semibold tracking-widest uppercase transition-all duration-300 rounded shadow-md hover:shadow-gold/15 cursor-pointer text-center active:scale-95"
          >
            Buy Now
          </button>
        </div>
      </div>
    </motion.div>
  );
}

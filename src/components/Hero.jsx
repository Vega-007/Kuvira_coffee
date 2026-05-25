import React from 'react';
import { motion } from 'framer-motion';

export default function Hero({ onExploreClick, onStoryClick }) {
  return (
    <section className="relative min-h-screen pt-28 md:pt-36 flex items-center overflow-hidden bg-gradient-to-b from-[#121212] via-[#16120D] to-[#121212] px-6 md:px-12">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[100px] -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[350px] h-[350px] bg-espresso/30 rounded-full blur-[80px] -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="lg:col-span-6 space-y-8 text-left z-10"
        >
          <div className="space-y-4">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-gold uppercase tracking-[0.25em] text-xs font-semibold font-sans block"
            >
              Artisanal Roasters Since 2024
            </motion.span>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7.5xl font-serif leading-[1.1] font-bold text-gold-gradient"
            >
              100% Pure.<br />
              Freshly Roasted.<br />
              <span className="text-white">No Chicory.</span>
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-base md:text-lg text-warm-gray font-light leading-relaxed max-w-xl"
          >
            Crafted for coffee lovers who value authenticity, aroma, and premium roasting traditions. Every batch is hand-sorted and slow-roasted to bring out rich, complex profiles without compromise.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4"
          >
            <button
              onClick={onExploreClick}
              className="px-8 py-4 bg-gold hover:bg-gold-dark text-charcoal font-sans font-semibold tracking-wider uppercase text-xs transition-all duration-300 rounded shadow-lg shadow-gold/10 hover:shadow-gold/25 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              Explore Collection
            </button>
            <button
              onClick={onStoryClick}
              className="px-8 py-4 border border-gold/40 hover:border-gold text-cream hover:text-gold font-sans font-semibold tracking-wider uppercase text-xs transition-all duration-300 rounded hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              Our Story
            </button>
          </motion.div>
          
          {/* Subtle details row */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="flex items-center gap-8 pt-8 border-t border-white/5 text-xs text-warm-gray font-mono"
          >
            <div>
              <span className="text-gold block mb-1">ORIGIN</span>
              <span>100% Arabica, Single Estate</span>
            </div>
            <div className="w-[1px] h-8 bg-white/10"></div>
            <div>
              <span className="text-gold block mb-1">ROAST LEVEL</span>
              <span>Medium-Dark Custom Profiles</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Side Visual Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.0, ease: 'easeOut' }}
          className="lg:col-span-6 relative flex justify-center items-center h-[400px] sm:h-[500px] lg:h-[600px] z-0"
        >
          {/* Light disk behind mockup */}
          <div className="absolute w-[280px] sm:w-[380px] h-[280px] sm:h-[380px] bg-gold/10 rounded-full blur-[80px] -z-10" />

          {/* Steaming Smoke Effects */}
          <div className="absolute top-[35%] right-[25%] pointer-events-none z-10 w-28 h-40 mix-blend-screen opacity-40">
            <div className="absolute w-2 h-16 bg-gradient-to-t from-transparent via-cream/10 to-transparent blur-md rounded-full animate-smoke" style={{ animationDelay: '0s', left: '15%' }} />
            <div className="absolute w-3 h-20 bg-gradient-to-t from-transparent via-gold/15 to-transparent blur-lg rounded-full animate-smoke" style={{ animationDelay: '2.5s', left: '45%' }} />
            <div className="absolute w-1.5 h-14 bg-gradient-to-t from-transparent via-cream/8 to-transparent blur-sm rounded-full animate-smoke" style={{ animationDelay: '5s', left: '70%' }} />
          </div>

          {/* Main Mockup Image Wrapper */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="relative max-w-[85%] sm:max-w-[70%] lg:max-w-full drop-shadow-[0_25px_40px_rgba(0,0,0,0.8)]"
          >
            <img
              src="/images/hero-coffee.png"
              alt="Kuvira Coffee Premium Bag & Espresso Scene"
              className="rounded-2xl border border-white/5 object-cover max-h-[450px] sm:max-h-[550px]"
            />
            {/* Soft gold accent border reflection */}
            <div className="absolute inset-0 rounded-2xl border border-gold/10 pointer-events-none" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

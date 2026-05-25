import React, { useState, useEffect } from 'react';
import { Search, User, ShoppingBag, Menu, X } from 'lucide-react';

export default function Navbar({ cartCount, onCartOpen }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (id) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'glass-nav py-4 shadow-xl'
          : 'bg-transparent py-6 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Left - Logo */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center space-x-2 cursor-pointer group"
        >
          <span className="text-xl md:text-2xl font-serif font-bold tracking-[0.2em] text-white transition-colors duration-300 group-hover:text-gold">
            K U V I R A
          </span>
          <span className="w-1.5 h-1.5 bg-gold rounded-full transition-transform duration-300 group-hover:scale-150"></span>
        </div>

        {/* Center - Links (Desktop) */}
        <div className="hidden md:flex items-center space-x-10">
          {[
            { name: 'Shop', id: 'shop' },
            { name: 'Our Story', id: 'story' },
            { name: 'Sourcing', id: 'sourcing' },
            { name: 'Brew Guide', id: 'brew-guide' },
            { name: 'Contact', id: 'contact' },
          ].map((item) => (
            <button
              key={item.name}
              onClick={() => handleScrollTo(item.id)}
              className="text-sm uppercase tracking-[0.15em] text-[#B8B8B8] hover:text-white transition-colors duration-300 relative py-1 group cursor-pointer"
            >
              {item.name}
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full"></span>
            </button>
          ))}
        </div>

        {/* Right - Icons */}
        <div className="flex items-center space-x-6">
          <button className="text-cream hover:text-gold transition-colors duration-300 cursor-pointer hidden sm:block" aria-label="Search">
            <Search size={20} strokeWidth={1.5} />
          </button>
          <button className="text-cream hover:text-gold transition-colors duration-300 cursor-pointer hidden sm:block" aria-label="Profile">
            <User size={20} strokeWidth={1.5} />
          </button>
          <button
            onClick={onCartOpen}
            className="text-cream hover:text-gold transition-colors duration-300 relative p-1 cursor-pointer group flex items-center"
            aria-label="Open Cart"
          >
            <ShoppingBag size={22} strokeWidth={1.5} className="group-hover:scale-105 transition-transform duration-300" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-gold text-[#121212] text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-[#121212] animate-pulse-slow">
                {cartCount}
              </span>
            )}
          </button>
          
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-cream hover:text-gold transition-colors duration-300 md:hidden cursor-pointer"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed top-[69px] left-0 right-0 bottom-0 bg-[#121212] bg-opacity-95 backdrop-blur-xl border-t border-gold/10 z-40 transition-all duration-300 flex flex-col justify-center items-center space-y-8">
          {[
            { name: 'Shop', id: 'shop' },
            { name: 'Our Story', id: 'story' },
            { name: 'Sourcing', id: 'sourcing' },
            { name: 'Brew Guide', id: 'brew-guide' },
            { name: 'Contact', id: 'contact' },
          ].map((item) => (
            <button
              key={item.name}
              onClick={() => handleScrollTo(item.id)}
              className="text-xl uppercase tracking-[0.2em] text-[#B8B8B8] hover:text-white transition-colors duration-300 font-serif"
            >
              {item.name}
            </button>
          ))}
          <div className="flex space-x-8 pt-6 border-t border-gold/10 w-1/2 justify-center">
            <button className="text-cream hover:text-gold transition-colors" aria-label="Search">
              <Search size={22} />
            </button>
            <button className="text-cream hover:text-gold transition-colors" aria-label="Profile">
              <User size={22} />
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

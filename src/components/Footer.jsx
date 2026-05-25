import React, { useState } from 'react';
import { Instagram, Twitter, Facebook, ArrowRight, ShieldCheck, Mail } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => {
      setSubscribed(false);
    }, 4000);
  };

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="contact" className="bg-[#121212] border-t border-white/5 pt-20 pb-10 px-6 md:px-12 relative overflow-hidden">
      {/* Subtle bottom glow */}
      <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-gold/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/5">
        {/* Brand Column */}
        <div className="lg:col-span-4 space-y-6 text-left">
          <div className="flex items-center space-x-2">
            <span className="text-xl md:text-2xl font-serif font-bold tracking-[0.2em] text-white">
              K U V I R A
            </span>
            <span className="w-1.5 h-1.5 bg-gold rounded-full"></span>
          </div>
          <p className="text-xs text-warm-gray leading-relaxed font-sans max-w-sm">
            Kuvira is dedicated to sourcing the finest estate coffees in India. We slow-roast in micro-batches and ship immediately, maintaining a strict 100% pure standard with no additives or chicory.
          </p>
          {/* Socials */}
          <div className="flex space-x-4 pt-2">
            {[
              { icon: <Instagram size={16} />, label: 'Instagram' },
              { icon: <Twitter size={16} />, label: 'Twitter' },
              { icon: <Facebook size={16} />, label: 'Facebook' },
            ].map((social, idx) => (
              <a
                key={idx}
                href="#"
                className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-warm-gray hover:text-gold hover:border-gold/50 transition-all duration-300 cursor-pointer"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Navigation Links Column */}
        <div className="lg:col-span-4 grid grid-cols-2 gap-8 text-left">
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-gold font-sans font-semibold mb-6">
              Our House
            </h4>
            <ul className="space-y-4 text-xs font-sans">
              {[
                { name: 'Shop Blends', id: 'shop' },
                { name: 'Our Story', id: 'story' },
                { name: 'Bean Sourcing', id: 'sourcing' },
                { name: 'Brewing Guide', id: 'brew-guide' },
              ].map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => handleScrollTo(link.id)}
                    className="text-warm-gray hover:text-white transition-colors cursor-pointer"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-gold font-sans font-semibold mb-6">
              Customer Care
            </h4>
            <ul className="space-y-4 text-xs font-sans">
              {[
                { name: 'Track Order', id: '#' },
                { name: 'Shipping & Returns', id: '#' },
                { name: 'FAQ', id: '#' },
                { name: 'Corporate Gifting', id: '#' },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.id}
                    className="text-warm-gray hover:text-white transition-colors cursor-pointer"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Column */}
        <div className="lg:col-span-4 space-y-6 text-left">
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-gold font-sans font-semibold mb-2">
              Subscribe to the Journal
            </h4>
            <p className="text-xs text-warm-gray font-sans leading-relaxed">
              Receive seasonal release announcements, exclusive micro-lot offerings, and brewing techniques.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="space-y-3">
            <div className="flex items-center bg-[#1A120B]/50 border border-gold/10 rounded overflow-hidden focus-within:border-gold transition-colors">
              <span className="pl-4 text-gold/60"><Mail size={14} /></span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-3 py-3 text-xs bg-transparent text-cream placeholder-warm-gray focus:outline-none font-sans"
              />
              <button
                type="submit"
                className="bg-gold hover:bg-gold-dark text-charcoal px-5 py-3 transition-colors duration-300 cursor-pointer flex items-center justify-center"
                aria-label="Subscribe"
              >
                <ArrowRight size={14} />
              </button>
            </div>
            
            {subscribed && (
              <span className="text-[10px] text-gold font-mono block animate-pulse">
                ✓ Thank you for subscribing to Kuvira Journal.
              </span>
            )}
          </form>

          <div className="flex items-center space-x-2 text-[10px] text-warm-gray font-mono pt-2">
            <ShieldCheck size={12} className="text-gold" />
            <span>100% Secure. We respect your privacy.</span>
          </div>
        </div>
      </div>

      {/* Bottom Footer Details */}
      <div className="max-w-7xl mx-auto w-full pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-warm-gray font-mono gap-4">
        <div>
          <span>© {new Date().getFullYear()} Kuvira Coffee Roasters Private Limited. All rights reserved.</span>
        </div>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-gold transition-colors">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}

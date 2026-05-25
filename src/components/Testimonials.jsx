import React from 'react';
import { Star, Instagram, Heart, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Testimonials() {
  const reviews = [
    {
      name: 'Aditya Sen',
      role: 'Certified Q-Grader',
      stars: 5,
      comment: 'Kuvira\'s Single-Origin Reserve blew me away. The brightness of the citrus and the subtle wild honey finish are incredibly well-preserved. It is rare to find roasters who do not mask the origin with over-roasting.',
      date: 'Verified Buyer',
    },
    {
      name: 'Pooja Hegde',
      role: 'Home Barista',
      stars: 5,
      comment: 'I’ve tried almost every premium brand in India, and the Artisanal Espresso Blend from Kuvira is my absolute favorite. The crema is dense, and it has this strong, velvety dark chocolate notes that cut through milk perfectly.',
      date: 'Verified Buyer',
    },
    {
      name: 'Vikram Malhotra',
      role: 'Coffee Aficionado',
      stars: 5,
      comment: 'The fact that they roast in small batches shows. The aroma when you open the bag is intoxicating. Plus, the 100% pure guarantee (zero chicory) makes the coffee taste extremely clean and complex.',
      date: 'Verified Buyer',
    },
  ];

  const socialRituals = [
    {
      tag: '@karan.brews',
      likes: '1.2k',
      caption: 'Morning pour-overs with Kuvira Signature Roast. The bloom is unbelievable! ☕✨',
      image: '/images/product-signature.png',
    },
    {
      tag: '@ananya_eats',
      likes: '840',
      caption: 'Nothing compares to Kuvira espresso to start the day. Rich crema and pure luxury. 🤎',
      image: '/images/product-espresso.png',
    },
    {
      tag: '@daily_grind_india',
      likes: '2.1k',
      caption: 'That canister is a work of art! Loving the Single-Origin notes. @kuviracoffee',
      image: '/images/product-reserve.png',
    },
  ];

  return (
    <section id="story" className="py-24 bg-[#121212] relative overflow-hidden px-6 md:px-12">
      {/* Glow elements */}
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-espresso/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full space-y-20">
        {/* Header */}
        <div className="text-center space-y-4">
          <span className="text-gold uppercase tracking-[0.25em] text-xs font-semibold font-sans block">
            Social Proof
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-cream tracking-wide">
            The Connoisseur’s Verdict
          </h2>
          <p className="text-sm text-warm-gray max-w-md mx-auto">
            Loved by coffee experts, baristas, and daily espresso lovers alike.
          </p>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-6"></div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-8 rounded-xl flex flex-col text-left justify-between space-y-6"
            >
              <div className="space-y-4">
                {/* Stars */}
                <div className="flex items-center space-x-1">
                  {[...Array(item.stars)].map((_, i) => (
                    <Star key={i} size={14} className="text-gold fill-gold" />
                  ))}
                </div>
                {/* Comment */}
                <p className="text-sm text-cream font-serif italic leading-relaxed font-light">
                  "{item.comment}"
                </p>
              </div>

              {/* Author Details */}
              <div className="border-t border-white/5 pt-4 flex justify-between items-center text-xs">
                <div>
                  <h4 className="font-sans font-semibold text-cream tracking-wide">
                    {item.name}
                  </h4>
                  <span className="text-[10px] text-warm-gray font-mono">{item.role}</span>
                </div>
                <span className="text-[10px] text-gold uppercase tracking-widest font-semibold font-sans">
                  {item.date}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Social Rituals / Instagram Collage Showcase */}
        <div className="space-y-10 pt-10 border-t border-white/5">
          <div className="text-left space-y-2">
            <h3 className="text-xl md:text-2xl font-serif font-bold text-cream tracking-wide">
              Shared Rituals
            </h3>
            <p className="text-xs text-warm-gray">
              Tag <span className="text-gold">@kuviracoffee</span> to get featured in our coffee club.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {socialRituals.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="group relative overflow-hidden aspect-square rounded-xl bg-espresso/50 border border-white/5"
              >
                {/* Thumbnail Image */}
                <img
                  src={item.image}
                  alt={item.tag}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
                
                {/* Hover Dark Overlay with Details */}
                <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6 text-left">
                  <div className="flex items-center justify-between text-xs text-gold">
                    <span className="font-semibold tracking-wide flex items-center gap-1.5">
                      <Instagram size={14} />
                      {item.tag}
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart size={12} className="fill-gold" />
                      {item.likes}
                    </span>
                  </div>
                  
                  <div className="space-y-3">
                    <p className="text-xs text-cream font-light leading-relaxed">
                      {item.caption}
                    </p>
                    <div className="flex items-center text-[10px] text-warm-gray gap-3">
                      <span className="flex items-center gap-1"><MessageCircle size={10} /> Reply</span>
                      <span>1d ago</span>
                    </div>
                  </div>
                </div>

                {/* Constant Static Icon to indicate social post */}
                <div className="absolute top-4 right-4 text-white/50 group-hover:opacity-0 transition-opacity pointer-events-none">
                  <Instagram size={18} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

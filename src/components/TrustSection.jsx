import React from 'react';
import { Calendar, Leaf, Sparkles, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TrustSection() {
  const standards = [
    {
      icon: <Calendar size={28} strokeWidth={1.5} />,
      title: 'Freshly Roasted Guarantee',
      description: 'Roasted in small micro-batches weekly. We print the exact roasting date on every package so you experience coffee at its peak aroma and flavor.',
    },
    {
      icon: <Leaf size={28} strokeWidth={1.5} />,
      title: 'Ethically Sourced Beans',
      description: 'Direct trade relationships with single estates across the Western Ghats. We ensure fair premium prices for farmers and support sustainable farming practices.',
    },
    {
      icon: <Sparkles size={28} strokeWidth={1.5} />,
      title: 'Handcrafted Micro-Roasts',
      description: 'Our master roaster monitors temperature and airflow manually for every profile, unlocking unique notes of dark chocolate, berry, and honey.',
    },
    {
      icon: <Award size={28} strokeWidth={1.5} />,
      title: '100% Pure (No Chicory)',
      description: 'No fillers, no artificial flavors, and absolutely zero chicory. Just pure, single-origin and blended Arabica beans for true coffee connoisseurs.',
    },
  ];

  return (
    <section id="sourcing" className="py-24 bg-[#16120D] border-t border-b border-gold/5 relative overflow-hidden px-6 md:px-12">
      {/* Background decoration */}
      <div className="absolute top-0 right-1/4 w-[300px] h-[300px] bg-gold/3 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[300px] h-[300px] bg-espresso/20 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full space-y-16">
        {/* Editorial Heading */}
        <div className="max-w-3xl text-left space-y-4">
          <span className="text-gold uppercase tracking-[0.25em] text-xs font-semibold font-sans block">
            Quality Above All
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-cream tracking-wide leading-tight">
            The Kuvira Standard. Uncompromisingly crafted.
          </h2>
          <div className="w-20 h-[1px] bg-gold mt-6"></div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {standards.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col text-left space-y-4 p-6 rounded-lg bg-[#121212]/30 border border-white/5 hover:border-gold/25 transition-all duration-300 group"
            >
              <div className="text-gold w-12 h-12 rounded bg-gold/5 flex items-center justify-center border border-gold/10 group-hover:bg-gold group-hover:text-charcoal transition-all duration-300">
                {item.icon}
              </div>
              <h3 className="text-lg font-serif font-semibold text-cream tracking-wide pt-2">
                {item.title}
              </h3>
              <p className="text-xs text-warm-gray leading-relaxed font-sans">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

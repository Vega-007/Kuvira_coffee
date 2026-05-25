import React, { useState } from 'react';
import { Coffee, Flame, Droplet, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function BrewGuide() {
  const [activeMethod, setActiveMethod] = useState(0);

  const methods = [
    {
      name: 'French Press',
      ratio: '1:15 (e.g., 20g coffee to 300g water)',
      grind: 'Coarse (resembling sea salt)',
      temp: '93°C (30 seconds off-boil)',
      time: '4 minutes brew time',
      tip: 'After plunging, wait 1 minute for the sediment to settle before pouring. This keeps the cup clean.',
      steps: [
        'Add freshly ground coarse Kuvira coffee to your press.',
        'Pour hot water evenly over the grounds, ensuring they are fully saturated.',
        'Place the lid on without plunging, and let it steep for 4 minutes.',
        'Gently plunge the press down, and immediately decant the brew to prevent over-extraction.'
      ]
    },
    {
      name: 'Pour Over (V60)',
      ratio: '1:16 (e.g., 15g coffee to 240g water)',
      grind: 'Medium-Fine (like table salt)',
      temp: '94°C',
      time: '3 minutes extraction',
      tip: 'Pour in circular motions, avoiding the paper filter edges directly. The bloom should rise beautifully.',
      steps: [
        'Rinse the paper filter with hot water to remove any paper taste, then discard the water.',
        'Add ground coffee and tap to level the bed.',
        'Pour 40g of water for the "bloom" and wait 30 seconds to let CO2 gas escape.',
        'Pour the remaining water in slow concentric circles, finishing the draw down around 3:00.'
      ]
    },
    {
      name: 'Espresso',
      ratio: '1:2 (e.g., 18g coffee to 36g espresso output)',
      grind: 'Fine (powdery texture)',
      temp: '92°C - 95°C',
      time: '25 - 30 seconds extraction',
      tip: 'Keep your tamp firm and level to prevent channeling. The flow should resemble warm honey.',
      steps: [
        'Dose 18g of finely ground coffee into the portafilter basket.',
        'Distribute grounds evenly and tamp level with firm, consistent pressure.',
        'Lock portafilter into the group head and start extraction immediately.',
        'Aim for a yield of 36g of liquid espresso within 25 to 30 seconds.'
      ]
    }
  ];

  return (
    <section id="brew-guide" className="py-24 bg-[#16120D]/60 relative overflow-hidden px-6 md:px-12 border-b border-white/5">
      <div className="absolute top-1/2 left-1/4 w-[300px] h-[300px] bg-gold/3 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full space-y-16">
        {/* Header */}
        <div className="max-w-3xl text-left space-y-4">
          <span className="text-gold uppercase tracking-[0.25em] text-xs font-semibold font-sans block">
            Crafting the Perfect Cup
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-cream tracking-wide">
            The Ritual & Brew Guide
          </h2>
          <p className="text-sm text-warm-gray max-w-xl">
            Great beans deserve a perfect ritual. Follow our recommended guidelines to unlock the full flavor profiles of Kuvira roasts.
          </p>
          <div className="w-20 h-[1px] bg-gold mt-6"></div>
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Method Selectors */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 gap-4 border-b lg:border-b-0 lg:border-r border-white/5 pr-0 lg:pr-8">
            {methods.map((method, idx) => (
              <button
                key={method.name}
                onClick={() => setActiveMethod(idx)}
                className={`px-6 py-4 text-left rounded-lg text-sm font-sans font-semibold tracking-wider uppercase transition-all duration-300 whitespace-nowrap cursor-pointer w-full flex items-center justify-between group ${
                  activeMethod === idx
                    ? 'bg-gold text-charcoal shadow-lg shadow-gold/5 border border-gold'
                    : 'bg-charcoal/20 border border-white/5 text-warm-gray hover:text-white hover:border-gold/25'
                }`}
              >
                <span>{method.name}</span>
                <Coffee size={14} className={activeMethod === idx ? 'text-charcoal' : 'text-warm-gray group-hover:text-gold transition-colors'} />
              </button>
            ))}
          </div>

          {/* Details Panel */}
          <div className="lg:col-span-8">
            <motion.div
              key={activeMethod}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="glass-card p-8 rounded-xl space-y-8 text-left"
            >
              {/* Recipe Specifications grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-6 border-b border-white/5">
                <div className="space-y-1">
                  <span className="text-[10px] text-gold uppercase tracking-wider font-mono flex items-center gap-1.5">
                    <Coffee size={12} /> Ratio
                  </span>
                  <p className="text-xs text-cream font-medium">{methods[activeMethod].ratio}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-gold uppercase tracking-wider font-mono flex items-center gap-1.5">
                    <Droplet size={12} /> Grind Size
                  </span>
                  <p className="text-xs text-cream font-medium">{methods[activeMethod].grind}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-gold uppercase tracking-wider font-mono flex items-center gap-1.5">
                    <Flame size={12} /> Water Temp
                  </span>
                  <p className="text-xs text-cream font-medium">{methods[activeMethod].temp}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-gold uppercase tracking-wider font-mono flex items-center gap-1.5">
                    <Clock size={12} /> Target Time
                  </span>
                  <p className="text-xs text-cream font-medium">{methods[activeMethod].time}</p>
                </div>
              </div>

              {/* Instructions steps */}
              <div className="space-y-4">
                <h4 className="text-sm font-serif font-bold text-white uppercase tracking-wider">
                  Brew Steps
                </h4>
                <ol className="space-y-3.5 list-none text-xs text-warm-gray leading-relaxed font-sans">
                  {methods[activeMethod].steps.map((step, index) => (
                    <li key={index} className="flex items-start gap-4">
                      <span className="w-5 h-5 rounded-full border border-gold/30 text-gold flex items-center justify-center font-mono text-[10px] flex-shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Tips Callout */}
              <div className="p-4 bg-gold/5 border-l-2 border-gold rounded text-xs leading-relaxed text-warm-gray italic">
                <span className="font-semibold text-gold not-italic block mb-1">PRO TIP</span>
                "{methods[activeMethod].tip}"
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}


import React from 'react';

const MarqueeSection: React.FC = () => {
  const items = [
    "MODULAR PROTECTION", "//", "CYBER AESTHETICS", "//", 
    "URBAN SAMURAI", "//", "WABI-SABI TECH", "//"
  ];

  return (
    <div className="w-full bg-surface-dark border-y border-white/5 overflow-hidden py-4">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="flex gap-12 text-text-dim text-xs font-bold tracking-[0.2em] mx-6">
            {items.map((item, idx) => (
              <span key={idx}>{item}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarqueeSection;

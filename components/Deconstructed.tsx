
import React from 'react';

const Deconstructed: React.FC = () => {
  return (
    <section className="py-20 bg-surface-light dark:bg-surface-dark border-t border-black/5 dark:border-white/5 overflow-hidden relative transition-colors duration-500">
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      <div className="absolute inset-0 hidden dark:block opacity-5 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      
      <div className="max-w-[1440px] mx-auto px-6 relative z-10">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-black dark:text-white tracking-tight uppercase">Deconstructed</h2>
            <p className="text-sm text-text-dim font-tc mt-1 uppercase tracking-widest">解構 // 技術規格</p>
          </div>
          <div className="hidden md:flex items-center gap-2 text-primary dark:text-neon-cyan text-xs font-mono border border-primary/20 dark:border-neon-cyan/20 px-4 py-1.5 rounded-full bg-primary/5 dark:bg-neon-cyan/5">
            <span className="w-2 h-2 bg-primary dark:bg-neon-cyan rounded-full animate-pulse"></span>
            INTERACTIVE VIEW
          </div>
        </div>
        
        <div className="relative w-full aspect-[16/9] md:aspect-[21/9] bg-slate-100 dark:bg-background-dark rounded-lg border border-black/10 dark:border-white/10 overflow-hidden group perspective-1000 transition-colors duration-500">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-60 dark:opacity-40 group-hover:scale-105 transition-transform duration-1000 ease-out" 
            style={{ 
              backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD5WkzSFTGnDPCP9aOjoMDvhAxbwkIYg-yKi5KkwFmul3haYQVor3vuZnypk5s126R7BlsGAzgEk2pAEhL487ZvjAPYwcQIyMFxwAX8xycfislMiscHV6e1FFMbqDmtBb6TZwuw-A9bmqh23M7-49ol6mFl3Lb9pOW5haq8sqpeYWTtZNSo1pTJNOatrFCFrxWpEOPS_AjlDn4EZVhHg0SzENhgCb4etxUV6aU_7waPPkjnAnOsCKqkqo0rAK3ptkK_XTbuWDOC9yw')",
              filter: 'grayscale(100%)'
            }}
          ></div>
          
          <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-between pointer-events-none">
            <div className="flex justify-between w-full opacity-20 dark:opacity-30">
              <div className="w-16 h-16 border-l border-t border-black dark:border-white"></div>
              <div className="w-16 h-16 border-r border-t border-black dark:border-white"></div>
            </div>

            {/* Callout Points */}
            <div className="absolute top-1/2 left-1/4 -translate-y-1/2 hidden md:block">
              <div className="flex items-center gap-4 group/item cursor-pointer pointer-events-auto">
                <div className="relative">
                   <div className="w-3 h-3 bg-primary rounded-full"></div>
                   <div className="absolute inset-0 w-3 h-3 bg-primary rounded-full animate-ping opacity-75"></div>
                </div>
                <span className="w-16 h-px bg-black/20 dark:bg-white/50"></span>
                <div className="bg-white/95 dark:bg-black/90 backdrop-blur px-4 py-3 border border-black/10 dark:border-white/10 text-xs text-black dark:text-white transform group-hover/item:-translate-y-1 transition-transform shadow-lg dark:shadow-none">
                  <span className="text-primary font-bold block font-tc mb-1">01. 外部殼體</span>
                  <span className="text-slate-500 dark:text-white/60">Carbon Fiber Composite</span>
                </div>
              </div>
            </div>

            <div className="absolute bottom-1/3 right-1/4 hidden md:block">
              <div className="flex items-center gap-4 flex-row-reverse group/item cursor-pointer pointer-events-auto">
                <div className="relative">
                   <div className="w-3 h-3 bg-primary rounded-full"></div>
                   <div className="absolute inset-0 w-3 h-3 bg-primary rounded-full animate-ping opacity-75"></div>
                </div>
                <span className="w-16 h-px bg-black/20 dark:bg-white/50"></span>
                <div className="bg-white/95 dark:bg-black/90 backdrop-blur px-4 py-3 border border-black/10 dark:border-white/10 text-xs text-black dark:text-white text-right transform group-hover/item:-translate-y-1 transition-transform shadow-lg dark:shadow-none">
                  <span className="text-primary font-bold block font-tc mb-1">02. 過濾核心</span>
                  <span className="text-slate-500 dark:text-white/60">HEPA-13 Replaceable</span>
                </div>
              </div>
            </div>

            <div className="flex justify-between w-full opacity-20 dark:opacity-30">
              <div className="w-16 h-16 border-l border-b border-black dark:border-white"></div>
              <div className="w-16 h-16 border-r border-b border-black dark:border-white text-right flex flex-col justify-end">
                <span className="text-[10px] text-text-dim font-mono tracking-widest">FIG 2.0 // MENPO-X</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Deconstructed;

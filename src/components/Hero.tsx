
import React from 'react';

const Hero: React.FC = () => {
  return (
    <header className="relative w-full h-[100dvh] flex flex-col justify-end pb-24 overflow-hidden">
      {/* Background Image with breathing effect */}
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center transition-all duration-[4s] ease-in-out animate-[pulse_6s_infinite]" 
          style={{ 
            backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCKR_vTU2KGrJieIzzDatnNJuCKBAjNK2obLKTFf1U-WtMgC99RITiZb-PrU62Zmh6sNIkVKYEu3Z3JvSInd4xgD6oHltl0VONli1UN7n3RJnSf7HtxNOTCnT9Mm2qyEtwsNvduyh7Uibj0c1CmBgEVq_iE_iiciNKP_k4TSu9XytIyOg0vRWfASWVtvarhT0bL-X5v6EDlHR6WqKb1N6LHxseRMacwNAhxAP2b_4nS9Fd6jT20GYSTdkxxo6p_E_TzMEuuKBUTxNg')",
            backgroundPosition: 'center 30%'
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 items-end">
        <div className="md:col-span-8 flex flex-col items-start text-left animate-[fadeInUp_1s_ease-out]">
          <div className="mb-4 flex items-center gap-4">
            <div className="h-px w-8 bg-neon-cyan"></div>
            <p className="text-neon-cyan text-xs tracking-[0.3em] font-bold uppercase">System Online // Version 2.0</p>
          </div>
          
          <div className="relative mb-6">
            <h2 className="text-[12vw] leading-none font-black tracking-tighter text-white/10 absolute -bottom-4 -left-[2vw] select-none pointer-events-none whitespace-nowrap hidden lg:block">
              MENPO
            </h2>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white font-tc leading-[1.1]">
              戴上面具，<br/>釋放視覺張力。
            </h1>
          </div>

          <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-12 mt-4">
            <p className="text-lg font-tc font-light text-gray-300 tracking-widest border-l border-white/30 pl-4">
              啞光黑的<span className="text-primary font-bold">模組化建築美學。</span>
            </p>
            <button className="group relative px-8 py-4 bg-transparent border border-white/30 hover:border-primary overflow-hidden transition-all duration-300">
              <div className="absolute inset-0 w-full h-full bg-primary -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out"></div>
              <span className="relative flex items-center gap-3 text-white font-bold tracking-widest text-sm">
                EXPLORE MODULES <span className="font-tc font-normal opacity-80">探索模組</span>
                <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1">arrow_forward</span>
              </span>
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 right-8 md:right-12 hidden md:flex flex-col items-end gap-2 text-white/50 animate-bounce">
        <span className="text-[10px] tracking-[0.2em] uppercase vertical-text h-auto rotate-180">Scroll</span>
        <span className="material-symbols-outlined text-sm">keyboard_arrow_down</span>
      </div>
    </header>
  );
};

export default Hero;

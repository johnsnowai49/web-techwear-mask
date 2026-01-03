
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
          </div>

          <div className="relative mb-6">
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white font-tc leading-[1.1]">
              MENPO
            </h2>
            <p className="text-white text-lg mt-2">
              重新定義你的口罩
            </p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 right-8 md:right-12 hidden md:flex flex-col items-end gap-2 text-white/50 animate-bounce">
        <span className="material-symbols-outlined text-sm">keyboard_arrow_down</span>
      </div>
    </header>
  );
};

export default Hero;

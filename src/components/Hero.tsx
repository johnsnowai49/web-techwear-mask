
import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <header className="relative w-full h-[100dvh] flex flex-col justify-end pb-24 overflow-hidden">
      {/* Background Image with breathing effect */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center transition-all duration-[4s] ease-in-out "
          style={{
            backgroundImage: "url('/hero_full.png')",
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
    </header>
  );
};

export default Hero;


import React from 'react';
import { Box, Cpu, Wind } from 'lucide-react';

const Philosophy: React.FC = () => {
  return (
    <section id="section-brand" className="py-24 px-6 md:px-12 lg:px-24 max-w-[1440px] mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        <div className="md:col-span-4 flex flex-row-reverse md:flex-row justify-between md:justify-start gap-8">
          <div className="hidden md:block w-px h-64 bg-gradient-to-b from-primary to-transparent"></div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2 uppercase tracking-tight dark:text-white">The Code</h2>
            <p className="text-primary text-sm font-mono tracking-widest mb-8">01 // PHILOSOPHY</p>
            <div className="vertical-text text-text-dim font-tc text-lg tracking-[0.3em] h-auto border-l border-black/10 dark:border-white/10 pr-4 md:border-none md:pr-0">
              傳統與未來的交匯點。
              <br /><br />
              全新的面孔。
            </div>
          </div>
        </div>

        <div className="md:col-span-8 flex flex-col gap-12">
          <p className="text-xl md:text-2xl text-slate-600 dark:text-gray-300 leading-relaxed font-light font-tc transition-colors duration-500">
            侵略性的線條，手術級的精確。完美融合時尚與機能。
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <FeatureCard
              icon={<Box size={32} strokeWidth={1.5} />}
              title="模組化設計"
              desc="可自定義的外殼模組，實現個人化表達。"
            />
            <FeatureCard
              icon={<Cpu size={32} strokeWidth={1.5} />}
              title="賽博美學"
              desc="預留模組化接口，供未來科技擴充。"
            />
            <FeatureCard
              icon={<Wind size={32} strokeWidth={1.5} />}
              title="人體工學貼合"
              desc="透氣設計確保全天候配戴舒適。"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; desc: string }> = ({ icon, title, desc }) => (
  <div className="p-6 rounded bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/5 hover:border-primary/50 transition-all duration-300 group cursor-default shadow-sm dark:shadow-none">
    <div className="text-black dark:text-white mb-4 group-hover:text-primary transition-colors flex items-center justify-start">
      {icon}
    </div>
    <h3 className="text-black dark:text-white font-bold mb-2 font-tc tracking-wide">{title}</h3>
    <p className="text-sm text-text-dim font-tc leading-relaxed">{desc}</p>
  </div>
);

export default Philosophy;

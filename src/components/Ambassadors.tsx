
import React from 'react';

const stylingLooks = [
  {
    id: '01',
    look: 'LOOK_01',
    name: 'URBAN VANGUARD',
    name_zh: '城市先鋒',
    image: '/look_01.png',
    size: 'normal'
  },
  {
    id: '02',
    look: 'LOOK_02',
    name: 'CYBER OPERATIVE',
    name_zh: '賽博特工',
    image: '/look_02.png',
    size: 'normal'
  },
  {
    id: '03',
    look: 'LOOK_03',
    name: 'NEURAL DEFENSE',
    name_zh: '神經防禦',
    image: '/look_03.png',
    size: 'normal'
  }
];

const Ambassadors: React.FC = () => {
  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 max-w-[1440px] mx-auto border-b border-black/5 dark:border-white/5 transition-colors duration-500">
      <div className="flex flex-col gap-16">
        <div className="flex flex-col md:flex-row justify-between items-baseline gap-6 border-b border-black/10 dark:border-white/10 pb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="w-12 h-px bg-primary"></span>
              <span className="text-primary text-xs font-mono tracking-[0.4em] uppercase">Visual Identity</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase leading-none text-black dark:text-white">
              Styling Lookbook

            </h2>
            <p className="text-text-dim max-w-sm font-tc text-sm leading-relaxed border-l border-black/20 dark:border-white/20 pl-6">
              探索模組化與城市高端時尚的協同作用。將機能美學融入日常廓形，定義新世紀的臉譜視覺。
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {stylingLooks.map((item, index) => (
            <div
              key={item.id}
              className={`group relative overflow-hidden rounded-sm bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/5 transition-all duration-700 hover:border-primary/40 shadow-sm dark:shadow-none ${item.size === 'tall' ? 'lg:mt-12' : 'lg:mb-12'}`}
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <div
                  className="w-full h-full bg-cover bg-center grayscale-[0.5] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 ease-out"
                  style={{ backgroundImage: `url('${item.image}')` }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
              </div>

              <div className="p-6 transition-colors duration-500">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[10px] text-primary font-bold tracking-[0.3em] font-mono">{item.look}</span>
                </div>
                <h3 className="text-lg font-bold tracking-tight mb-1 uppercase text-black dark:text-white group-hover:text-primary transition-colors">{item.name}</h3>
                <p className="text-sm text-black/40 dark:text-white/40 font-tc tracking-widest">{item.name_zh}</p>

                <div className="mt-6 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-2 group-hover:translate-y-0">
                  <span className="text-[10px] text-black/60 dark:text-white/60 font-mono tracking-widest uppercase cursor-pointer hover:text-primary dark:hover:text-white">View Details</span>
                  <span className="text-[10px] text-black/60 dark:text-white/60 font-mono tracking-widest uppercase cursor-pointer hover:text-primary dark:hover:text-white">Shop Mask</span>
                </div>
              </div>

              {/* Decorative Corner */}
              <div className="absolute top-0 left-0 w-8 h-8 pointer-events-none overflow-hidden">
                <div className="absolute top-0 left-0 w-px h-full bg-black/10 dark:bg-white/10 group-hover:bg-primary transition-colors"></div>
                <div className="absolute top-0 left-0 h-px w-full bg-black/10 dark:bg-white/10 group-hover:bg-primary transition-colors"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Ambassadors;

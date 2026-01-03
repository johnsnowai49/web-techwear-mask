
import React from 'react';

const stylingLooks = [
  { 
    id: '01', 
    look: 'LOOK_01', 
    name: 'URBAN VANGUARD', 
    name_zh: '城市先鋒',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUI8mfhsT4WFbtuljm7Inr8IBI6tNX3pgngvCJkqVTwpv16N7v8Os7MvMOskh0hFS3gbDjCNOvxZBy8YfNO-HUjmjFogEwUJ3TvVL4kOIVIQ-9d6pYegXpKp9gbZe2j5uWM86lVxqBPtZCnzdeFymfrc1HivdxhCHNjdZxsdchBr5ayfcIEqY6DmFzS7u9cO1oNimw1B5OeVJ3QDrUCJ49RFa8YeM4_5I7Jm9VAB-hTHg3gn5Yk6JWjKSWt4pksKsS1ROfRbDmzVs',
    size: 'tall'
  },
  { 
    id: '02', 
    look: 'LOOK_02', 
    name: 'CYBER OPERATIVE', 
    name_zh: '賽博特工',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDYhk9Rkx2txbVzd8CMnyu4-djiFYJX01prjwBvZCdrUcNg0BhRoVVRkKquSNST0Pqcwz2G2TajWVnY4vy4JGWVVcCAOh3QuN2Tjb8Qo6mYS55aE7hUob4OxCZbHGFuuf3eKWHiCSERj39jtzVDLJoqkB1ssWAiVtTvgOYEoN4klVsxyuKj_jVkU8Fzyn9Uw_hOUdlTIFXjwBrP_72aeCWYE9em8sxwCC-CBi9mneXpLFmmi3nyuuJG_azFy4u09gU8qkwjrJZ9ct8',
    size: 'normal'
  },
  { 
    id: '03', 
    look: 'LOOK_03', 
    name: 'NEURAL DEFENSE', 
    name_zh: '神經防禦',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB6611EvM5d2iiFpmbbb2nyDCyxIBonRvL56LNHQjRV5PD4ELnCMmdjvB3O66rIQ9MERcFuQxRIXqo-tws-T_Mm0Nsz7LYYE13bn1YdFIjhXOzVmfUMpf9Bk7SKU29uw9fvItRJVkC-vug5PQOeLmt0V1C7XLLdJ16Cu-gbTOHQHxUggLel1DckcqKRG_rTmHQwT4pWb4ZZsYP2_1FZEP2jId9jenuWhg3PfXAzXq6tNF88yeg_EqNLMZ8z1ilSyOwIClJEyQd11aY',
    size: 'normal'
  },
  { 
    id: '04', 
    look: 'LOOK_04', 
    name: 'STEALTH PROTOCOL', 
    name_zh: '隱匿協定',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBFPuj1aQmCxv7YuSMtyPfIvNMjW2YT2QuGnVyWtNY2upB9pInoIFWSlRi9s2APLfrVMb6Tk3cGsjq3KkOtfpFYjmGfU8bKPcA-JIXW_avpkj-SKB69fhYknR5HcWz8CaymmagtpNYNY3Xg8kTjyjWAWMVx-B_q9_HiodQXjEhMLlMEyzAXWmcf5D1sPL5H_guiwupmFuKZCy54Gss-voPj7ozQVyMsDEg7OHz8COv02Ls-TvqK2OpJ_iMoNWNFnXwEVlhKsvMlK7Q',
    size: 'tall'
  },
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
              <span className="block text-2xl md:text-3xl font-tc font-light text-black/40 dark:text-white/40 mt-2 tracking-widest">時尚穿搭指引</span>
            </h2>
          </div>
          <p className="text-text-dim max-w-sm font-tc text-sm leading-relaxed border-l border-black/20 dark:border-white/20 pl-6">
            探索模組化防護與城市高端時尚的協同作用。將機能美學融入日常廓形，定義新世紀的視覺武裝。
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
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
                
                {/* Overlay Details */}
                <div className="absolute top-4 right-4 text-[10px] font-mono text-white/30 tracking-widest vertical-text rotate-180 h-24">
                  MENPO // OPS_SERIAL_{item.id}
                </div>
              </div>
              
              <div className="p-6 transition-colors duration-500">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[10px] text-primary font-bold tracking-[0.3em] font-mono">{item.look}</span>
                  <span className="material-symbols-outlined text-black/20 dark:text-white/20 text-sm group-hover:text-primary transition-colors">add_circle</span>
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

        <div className="flex justify-center mt-8">
          <button className="group relative px-12 py-5 bg-black dark:bg-white text-white dark:text-black font-bold tracking-[0.2em] text-xs uppercase overflow-hidden hover:text-white transition-colors duration-300 shadow-xl dark:shadow-none">
            <div className="absolute inset-0 w-full h-full bg-primary -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-in-out"></div>
            <span className="relative z-10 font-tc">查看完整造型型錄 EXPLORE ALL LOOKS</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Ambassadors;


import React from 'react';

const products = [
  {
    id: '01',
    name: 'TYPE-01: THE SHOGUN (將軍)',
    desc: '全臉覆蓋。強化消光表面處理。',
    price: '$180',
    badge: '熱銷排行',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAel6Rqm0418pGQ93WPdoO71V-GkB1BKaiXH7V7V8qYSpthfwGVaETtDh33PCfsPRuzXNxUHveg1TfJjZhhrvic0wqmOMXxPuI-K1A8zinokWORiTo9igZEsyBfkDVox9tYchfTP-NE38UfndHE_TSGQjzwJp4MELwSprU1P8fuCrnsy7XHm8uZRmSFnnaLJ8Htc5xX8dQO8VJ6Za_JL7TUTydRgOaHJEJPmSuu0RHD0qcGM4BzjdNvQQ_w57A1Gi9bO7MZbAuqk7M'
  },
  {
    id: '02',
    name: 'TYPE-02: THE GHOST (幽靈)',
    desc: '輕量化局部外殼。高機動性。',
    price: '$145',
    badge: '新品上市',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDvcI8jophTQmjAcuhr7qnJC-ON5VBKI8BrVMszKA23QtMewm6ApnrZxPbmlC85UhBGskM6YD980HPjNxxtehEu7G2xS7T17OjBcYDT2u6KW6OjOWNSXFptnbP-X9w4M1M4n6jYNp2mJ-cLbMngdmQuZp2M-u6Dp-j9h54UYjblwpbMhxVT8AFGS-2xYQ32Mg2zZNT_OR_ATHjgGXpZXl3LsYNoH4RlNW6foXwQgy8BcWSSi7TgSLs7KEsicdMiIiGM2AwEF12ir-o'
  }
];

const LatestDrops: React.FC = () => {
  return (
    <section id="section-collection" className="py-24 px-6 md:px-12 lg:px-24 max-w-[1440px] mx-auto">
      <div className="flex flex-col gap-12">
        <div className="flex flex-col md:flex-row justify-between items-end gap-4">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight uppercase">Latest Drops</h2>
            <p className="text-text-dim mt-2 max-w-md font-tc">限量版模組化外殼。為新世界而設計。</p>
          </div>
          <button className="text-sm font-bold text-white border-b border-primary hover:text-primary transition-all pb-1 font-tc uppercase tracking-widest">
            查看完整系列
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {products.map((p) => (
            <div key={p.id} className="group cursor-pointer">
              <div className="relative w-full aspect-[4/3] overflow-hidden rounded bg-surface-dark border border-white/5">
                <div className={`absolute top-6 left-6 z-10 text-white text-[10px] font-bold px-3 py-1.5 uppercase tracking-[0.2em] font-tc backdrop-blur-md ${p.id === '01' ? 'bg-primary/90' : 'bg-white/10'}`}>
                  {p.badge}
                </div>
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                  style={{ backgroundImage: `url('${p.image}')` }}
                ></div>
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="px-8 py-4 border border-white text-white font-bold tracking-widest hover:bg-white hover:text-black transition-all font-tc duration-300 uppercase text-sm">
                    立即購買
                  </span>
                </div>
              </div>
              <div className="mt-6 flex justify-between items-start">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-primary transition-colors tracking-tight uppercase">{p.name}</h3>
                  <p className="text-sm text-text-dim mt-2 font-tc tracking-wide leading-relaxed">{p.desc}</p>
                </div>
                <span className="text-xl font-mono text-white pt-1">{p.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestDrops;

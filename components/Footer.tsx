
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-100 dark:bg-[#050505] border-t border-black/5 dark:border-white/5 pt-20 pb-10 transition-colors duration-500">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-1 rounded bg-black/5 dark:bg-transparent">
                <img 
                  alt="MENPO Logo" 
                  className="w-6 h-6 object-contain dark:brightness-200 transition-all" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFko3oSOElYexgUO7-JM181GWjEzG3xgNQsNYOSmAtbjSibbNx9ff3DLVcqi5lN1d3zb5MabE4hWQPTzE8N6Qr_otfaCpkJjMGlLKdmNaOOSBGXJbC1ZINb3S0axx8i5y8K9kRQSETytIF8nDcY4CteEvuIBJbM-Q4bVcQSkk8a_9436bI0QvHJMuRgMawSIcRK_bWMxhyPJfqFkf8vV2NBmSixOw6Qzw4u5A3LE2zebrPqmsmpCONGm1mLmQmGMizppKt_p5ZJdk"
                />
              </div>
              <h2 className="text-lg font-bold tracking-[0.2em] uppercase text-black dark:text-white">MENPO</h2>
            </div>
            <p className="text-text-dim text-sm leading-relaxed font-tc max-w-xs">
              透過古代紀律與未來科技的視角，重新定義城市防護。
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-8 md:gap-12 md:col-span-2">
            <div>
              <h4 className="font-bold mb-8 text-xs tracking-[0.2em] font-tc uppercase text-black dark:text-white">探索</h4>
              <ul className="flex flex-col gap-5 text-xs text-text-dim font-tc tracking-widest uppercase">
                <li><a className="hover:text-primary transition-colors" href="#">模組配件</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">系列收藏</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">造型型錄</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">核心技術</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-8 text-xs tracking-[0.2em] font-tc uppercase text-black dark:text-white">支援</h4>
              <ul className="flex flex-col gap-5 text-xs text-text-dim font-tc tracking-widest uppercase">
                <li><a className="hover:text-primary transition-colors" href="#">常見問題</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">運送資訊</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">退換貨政策</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">聯絡我們</a></li>
              </ul>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-8 text-xs tracking-[0.2em] font-tc uppercase text-black dark:text-white">訂閱電子報</h4>
            <p className="text-[10px] text-text-dim mb-6 font-tc tracking-widest uppercase">加入先鋒行列。接收新品發布資訊。</p>
            <div className="flex group">
              <input 
                className="bg-white dark:bg-surface-dark border border-black/10 dark:border-white/10 text-black dark:text-white text-[10px] px-5 py-3 w-full focus:outline-none focus:border-primary transition-colors font-mono tracking-widest" 
                placeholder="EMAIL ADDRESS" 
                type="email"
              />
              <button className="bg-primary text-white px-5 py-3 hover:bg-black dark:hover:bg-white dark:hover:text-black transition-all duration-300">
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-black/5 dark:border-white/5 pt-10 text-[10px] text-text-dim tracking-widest font-mono uppercase">
          <p>© 2023 MENPO INDUSTRIES. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8 mt-6 md:mt-0 font-tc tracking-widest">
            <span className="cursor-pointer hover:text-black dark:hover:text-white transition-colors">使用條款</span>
            <span className="cursor-pointer hover:text-black dark:hover:text-white transition-colors">隱私權政策</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

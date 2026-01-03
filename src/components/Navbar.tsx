
import React from 'react';
import ThemeToggle from './ThemeToggle';

interface NavbarProps {
  scrolled: boolean;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ scrolled, theme, onToggleTheme }) => {
  const logoSrc = theme === 'dark' ? '/logo_white_500.png' : '/logo_black_500.png';

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md py-4 border-b border-black/5 dark:border-white/5' : 'bg-transparent py-6'}`}>
      <div className="max-w-[1440px] mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <img
            alt="MENPO Logo"
            className="w-8 h-8 object-contain transition-all duration-500"
            src={logoSrc}
            onError={(e) => {
              // Fallback if public files don't exist yet in the environment
              (e.target as HTMLImageElement).src = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBFko3oSOElYexgUO7-JM181GWjEzG3xgNQsNYOSmAtbjSibbNx9ff3DLVcqi5lN1d3zb5MabE4hWQPTzE8N6Qr_otfaCpkJjMGlLKdmNaOOSBGXJbC1ZINb3S0axx8i5y8K9kRQSETytIF8nDcY4CteEvuIBJbM-Q4bVcQSkk8a_9436bI0QvHJMuRgMawSIcRK_bWMxhyPJfqFkf8vV2NBmSixOw6Qzw4u5A3LE2zebrPqmsmpCONGm1mLmQmGMizppKt_p5ZJdk';
              if (theme === 'dark') (e.target as HTMLImageElement).style.filter = 'brightness(200%)';
              else (e.target as HTMLImageElement).style.filter = 'brightness(0%)';
            }}
          />
          <h1 className={`text-lg font-bold tracking-[0.1em] transition-colors duration-500 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
            MENPO
          </h1>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a className={`text-sm font-medium hover:text-primary transition-colors tracking-widest font-tc ${theme === 'dark' ? 'text-white/70' : 'text-black/70'}`} href="#section-collection">系列收藏</a>
          <a className={`text-sm font-medium hover:text-primary transition-colors tracking-widest font-tc ${theme === 'dark' ? 'text-white/70' : 'text-black/70'}`} href="#section-accessories">模組配件</a>
          <a className={`text-sm font-medium hover:text-primary transition-colors tracking-widest font-tc ${theme === 'dark' ? 'text-white/70' : 'text-black/70'}`} href="#section-brand">關於品牌</a>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <div className="hidden md:block h-4 w-px bg-black/10 dark:bg-white/10 mx-2"></div>

          {/* Theme Toggle */}
          {/* <ThemeToggle theme={theme} onToggle={onToggleTheme} /> */}

          <button className={`md:hidden p-2 transition-colors duration-500 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

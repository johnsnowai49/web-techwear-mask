
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeSection from './components/MarqueeSection';
import Philosophy from './components/Philosophy';
import Deconstructed from './components/Deconstructed';
import Ambassadors from './components/Ambassadors';
import Footer from './components/Footer';
import AIStylistAssistant from './components/AIStylistAssistant';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    // Check local storage or system preference
    const saved = localStorage.getItem('menpo-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'dark'; // Default to dark as per original aesthetic
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Update HTML class
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('menpo-theme', theme);

    return () => window.removeEventListener('scroll', handleScroll);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-black dark:text-white selection:bg-primary transition-colors duration-500">
      <Navbar scrolled={scrolled} theme={theme} onToggleTheme={toggleTheme} />
      
      <main>
        <Hero />
        <MarqueeSection />
        <Philosophy />
        <Deconstructed />
        <Ambassadors />
      </main>

      <Footer />
      
      {/* Floating AI Assistant */}
      <AIStylistAssistant />
    </div>
  );
};

export default App;

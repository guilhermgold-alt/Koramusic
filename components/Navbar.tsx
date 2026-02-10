
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 py-6 ${scrolled ? 'bg-glass border-b border-white/5 py-4' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="relative">
            {/* Outer rhythmic pulse */}
            <div className="absolute inset-0 bg-brand-gold/40 rounded-full animate-ping opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="w-9 h-9 bg-gradient-to-br from-brand-gold-light to-brand-gold-dark rounded-full flex items-center justify-center relative z-10 shadow-[0_0_20px_rgba(250,204,21,0.2)]">
              <div className="w-3.5 h-3.5 bg-brand-black rounded-full" />
            </div>
          </div>
          <span className="text-2xl font-black tracking-tighter uppercase group-hover:text-brand-gold transition-colors">Kora</span>
        </div>
        
        <div className="hidden md:flex items-center gap-10 text-[11px] font-bold text-white/50 uppercase tracking-[0.25em]">
          <a href="#" className="hover:text-brand-gold transition-colors relative group">
            Conceito
            <span className="absolute -bottom-1 left-0 w-0 h-px bg-brand-gold transition-all group-hover:w-full"></span>
          </a>
          <a href="#" className="hover:text-brand-gold transition-colors relative group">
            Processo
            <span className="absolute -bottom-1 left-0 w-0 h-px bg-brand-gold transition-all group-hover:w-full"></span>
          </a>
          <a href="#" className="hover:text-brand-gold transition-colors relative group">
            O Manifesto
            <span className="absolute -bottom-1 left-0 w-0 h-px bg-brand-gold transition-all group-hover:w-full"></span>
          </a>
        </div>

        <button className="px-8 py-3 bg-white text-brand-black rounded-full font-black text-xs uppercase tracking-widest hover:bg-brand-gold hover:scale-105 transition-all duration-300 transform active:scale-95 shadow-xl">
          Entrar
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

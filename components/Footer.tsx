
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-black pt-32 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="relative p-12 md:p-24 bg-brand-gray-dark rounded-[40px] border border-white/5 overflow-hidden reveal mb-32">
          {/* Decorative background circle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-gradient-to-br from-brand-gold/10 to-transparent rounded-full blur-[120px] pointer-events-none" />
          
          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-7xl font-bold tracking-tighter mb-8 leading-tight">
              Pronto para ouvir a sua <br /> <span className="gradient-text">própria voz?</span>
            </h2>
            <p className="text-lg md:text-xl text-white/50 mb-12">
              Junte-se à nova era da expressão artística. Crie sua primeira composição personalizada agora mesmo.
            </p>
            <button className="px-12 py-6 bg-white text-brand-black rounded-premium font-extrabold text-xl uppercase tracking-widest hover:bg-brand-gold hover:scale-105 transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
              Começar Agora
            </button>
            <p className="mt-8 text-xs text-white/20 font-medium tracking-widest uppercase">Sem necessidade de cartão de crédito para a primeira prévia</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-12 pt-12 border-t border-white/5">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-brand-gold rounded-full flex items-center justify-center">
                <div className="w-4 h-4 bg-brand-black rounded-full" />
              </div>
              <span className="text-2xl font-black tracking-tighter uppercase">KORA</span>
          </div>

          <div className="flex gap-8 text-xs font-bold text-white/30 uppercase tracking-[0.2em]">
            <a href="#" className="hover:text-brand-gold transition-colors">Termos</a>
            <a href="#" className="hover:text-brand-gold transition-colors">Privacidade</a>
            <a href="#" className="hover:text-brand-gold transition-colors">Instagram</a>
            <a href="#" className="hover:text-brand-gold transition-colors">Spotify</a>
          </div>

          <p className="text-xs text-white/20 font-medium">
            © 2024 KORA LABS. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

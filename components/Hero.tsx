
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import LiveViewers from './LiveViewers';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const musicCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(headlineRef.current, 
      { opacity: 0, y: 30 }, 
      { opacity: 1, y: 0, duration: 1.5, ease: "power4.out", delay: 0.5 }
    );
    tl.fromTo('.hero-sub', 
      { opacity: 0, y: 20 }, 
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }, 
      "-=0.8"
    );
    tl.fromTo('.hero-cta', 
      { opacity: 0, scale: 0.9 }, 
      { opacity: 1, scale: 1, duration: 1, ease: "back.out(1.7)" }, 
      "-=0.5"
    );

    // TUBES CURSOR INJECTION
    const script = document.createElement('script');
    script.type = 'module';
    script.innerHTML = `
      import TubesCursor from "https://cdn.jsdelivr.net/npm/threejs-components@0.0.19/build/cursors/tubes1.min.js";
      const canvas = document.getElementById('tubesCanvasHero');
      if (canvas) {
        const app = TubesCursor(canvas, {
          tubes: {
            colors: ["#FACC15", "#EAB308", "#171717"],
            lights: {
              intensity: 400,
              colors: ["#FDE047", "#FACC15", "#000000", "#ffffff"]
            }
          }
        });
        const size = () => {
          canvas.width = window.innerWidth;
          canvas.height = window.innerHeight;
        };
        size();
        window.addEventListener('resize', size);
      }
    `;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <section id="tubes-section" ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-brand-black pt-24">
      
      {/* Tubes Background */}
      <canvas id="tubesCanvasHero"></canvas>

      {/* Global Live Indicator (Floating Fixed) */}
      <LiveViewers />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-8 text-center lg:text-left">
            {/* The small pill is now fixed in the corner for a cleaner UI */}
            
            <h1 ref={headlineRef} className="text-6xl md:text-8xl xl:text-[160px] font-extrabold mb-10 tracking-tighter leading-[0.8] drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
              Sua história.<br />
              <span className="gradient-text italic font-black">KORA.</span>
            </h1>
            
            <p className="hero-sub text-lg md:text-2xl text-white/40 mb-12 max-w-2xl lg:mx-0 mx-auto font-light leading-relaxed">
              Música não é apenas som. É a tradução da sua jornada. Kora usa IA de próxima geração para esculpir trilhas sonoras únicas para os seus momentos.
            </p>
            
            <div className="hero-cta flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-8">
              <button className="group relative px-16 py-8 bg-brand-gold text-brand-black rounded-premium font-black text-xl 
                shadow-[0_0_30px_rgba(250,204,21,0.3)] 
                hover:shadow-[0_0_120px_rgba(250,204,21,0.8)] 
                hover:brightness-110
                transition-all duration-700 transform hover:scale-[1.05] active:scale-95 uppercase tracking-widest overflow-hidden">
                <span className="relative z-10">Criar minha música</span>
                {/* Shine Sweep Effect */}
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-[shine_1.5s_ease-in-out_infinite] pointer-events-none"></div>
                {/* Overlay brightness pulse */}
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
              </button>
              <button className="px-12 py-8 bg-white/5 border border-white/10 text-white rounded-premium font-bold text-lg hover:bg-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-xl group">
                Explorar Biblioteca <span className="inline-block transition-transform group-hover:translate-x-1 ml-2">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-10">
        <div className="w-px h-24 bg-gradient-to-b from-brand-gold to-transparent" />
      </div>

      <style>{`
        @keyframes shine {
          0% { transform: translateX(-100%) rotate(25deg); }
          100% { transform: translateX(200%) rotate(25deg); }
        }
      `}</style>
    </section>
  );
};

export default Hero;

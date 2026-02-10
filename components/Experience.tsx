
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Experience: React.FC = () => {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = document.querySelectorAll('.parallax-item');
    
    items.forEach((item, index) => {
      // Assign different speeds based on index to create depth
      const speed = (index + 1) * 0.5;
      
      gsap.to(item, {
        y: -150 * speed,
        rotation: index % 2 === 0 ? 15 : -15, // Subtle rotation for organic feel
        ease: "none",
        scrollTrigger: {
          trigger: bgRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1, // Added a bit of smoothing to the scrub
        }
      });
    });
  }, []);

  return (
    <section ref={bgRef} className="relative py-48 bg-brand-black overflow-hidden flex items-center justify-center">
      {/* Decorative Floating Elements with Parallax */}
      <div className="absolute top-20 left-10 w-48 h-48 bg-brand-gold/5 rounded-full blur-[80px] parallax-item pointer-events-none" />
      <div className="absolute bottom-40 right-10 w-64 h-64 bg-brand-gold/10 rounded-full blur-[100px] parallax-item pointer-events-none" />
      <div className="absolute top-1/2 left-[15%] w-32 h-32 bg-white/5 rounded-full blur-[60px] parallax-item pointer-events-none" />
      <div className="absolute bottom-[20%] left-[60%] w-40 h-40 bg-brand-gold/5 rounded-full blur-[90px] parallax-item pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-xs font-bold uppercase tracking-[0.5em] text-brand-gold mb-12 reveal">O Manifesto</h2>
        <p className="text-4xl md:text-7xl font-bold tracking-tighter leading-[1.1] mb-12 reveal">
          Criamos o <span className="gradient-text">inalcançável</span>. <br />
          Esculpimos o <span className="text-white/20">etéreo</span>. <br />
          Damos voz à sua <span className="italic">alma</span>.
        </p>
        <div className="w-16 h-1 bg-brand-gold mx-auto mb-12 reveal" />
        <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed reveal">
          Em um mundo saturado de ruído, KORA busca o silêncio necessário para criar melodias que importam. Não é sobre música gerada. É sobre arte co-criada entre o homem e a máquina.
        </p>
      </div>
    </section>
  );
};

export default Experience;


import React from 'react';

const quotes = [
  {
    text: "Nunca ouvi algo tão 'meu'. A Kora conseguiu capturar a essência da história que escrevi para o meu primeiro filho.",
    author: "Elena R.",
    role: "Escritora"
  },
  {
    text: "Como diretor, encontrei na Kora a agilidade que precisava sem perder a profundidade cinematográfica que o cinema exige.",
    author: "Marcus V.",
    role: "Cineasta"
  },
  {
    text: "Transformei meu pedido de casamento em uma sinfonia. Ela chorou antes mesmo de eu dizer qualquer palavra.",
    author: "Gabriel L.",
    role: "Pai de família"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-32 bg-brand-gray relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-xl reveal">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">Ecos de <br /> <span className="gradient-text">Impacto.</span></h2>
          </div>
          <div className="text-right reveal">
            <div className="flex gap-2 justify-end mb-4">
               {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-brand-gold" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
               ))}
            </div>
            <p className="text-sm font-bold uppercase tracking-widest text-white/40">Mais de 10.000 histórias sonorizadas</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {quotes.map((q, i) => (
            <div key={i} className="reveal group">
              <div className="text-5xl text-brand-gold opacity-20 mb-6 group-hover:opacity-100 transition-opacity">“</div>
              <p className="text-xl italic text-white/80 mb-8 leading-relaxed">
                {q.text}
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-brand-gray-light rounded-full border border-white/10" />
                <div>
                  <h4 className="font-bold text-white">{q.author}</h4>
                  <p className="text-xs text-white/30 uppercase tracking-widest">{q.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

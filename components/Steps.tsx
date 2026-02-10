
import React from 'react';

const steps = [
  {
    number: "01",
    title: "Conte sua história",
    description: "Descreva uma memória, um sentimento ou o roteiro que você deseja sonorizar. A IA processa o subtexto emocional da sua narrativa.",
    color: "from-yellow-500/10 to-transparent"
  },
  {
    number: "02",
    title: "Escolha a vibe",
    description: "Defina o gênero, o ritmo e os instrumentos. De orquestras épicas a batidas lo-fi minimalistas. Você é o maestro.",
    color: "from-brand-gold/10 to-transparent"
  },
  {
    number: "03",
    title: "Receba sua música",
    description: "Em segundos, sua composição exclusiva é finalizada. Alta fidelidade sonora pronta para ser eternizada.",
    color: "from-yellow-600/10 to-transparent"
  }
];

const Steps: React.FC = () => {
  return (
    <section className="py-32 bg-brand-gray-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-24 text-center reveal">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">Processo <span className="gradient-text">Invisível.</span></h2>
          <p className="text-white/40 max-w-xl mx-auto">Complexidade tecnológica escondida sob uma interface desenhada para a sua intuição.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <div 
              key={idx} 
              className={`group relative p-12 bg-brand-gray rounded-premium border border-white/5 hover:border-brand-gold/20 transition-all duration-500 reveal`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${step.color} rounded-premium opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
              
              <span className="block text-6xl font-black text-white/5 mb-8 group-hover:text-brand-gold/10 transition-colors">
                {step.number}
              </span>
              
              <h3 className="text-2xl font-bold mb-4 tracking-tight group-hover:translate-x-2 transition-transform duration-300">
                {step.title}
              </h3>
              
              <p className="text-white/40 leading-relaxed text-sm group-hover:text-white/60 transition-colors">
                {step.description}
              </p>

              <div className="mt-8 h-1 w-0 bg-brand-gold transition-all duration-500 group-hover:w-full opacity-30" />
            </div>
          ))}
        </div>

        {/* Vertical line connection */}
        <div className="mt-24 flex justify-center">
          <div className="scroll-line w-px h-24 bg-gradient-to-b from-brand-gold to-transparent origin-top" />
        </div>
      </div>
    </section>
  );
};

export default Steps;

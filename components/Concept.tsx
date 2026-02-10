
import React from 'react';

const Concept: React.FC = () => {
  return (
    <section className="relative py-48 bg-brand-black overflow-hidden border-y border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          
          <div className="reveal">
            <h2 className="text-xs font-black uppercase tracking-[0.5em] text-brand-gold mb-8 italic">O Novo Padrão</h2>
            <h3 className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.85] mb-12 uppercase">
              Onde a <br /> <span className="text-white/20">técnica</span> <br /> encontra a <br /> <span className="gradient-text italic">emoção.</span>
            </h3>
            <p className="text-xl text-white/40 leading-relaxed font-light max-w-md">
              Não entregamos apenas arquivos. Entregamos identidades. Kora é a ferramenta definitiva para criadores que buscam autenticidade em um mundo de clones.
            </p>
          </div>

          <div className="relative reveal">
            <div className="absolute -inset-10 bg-brand-gold/5 blur-[100px] rounded-full pointer-events-none" />
            <div className="relative border-l-2 border-brand-gold/20 pl-12 space-y-24">
              
              <div>
                <span className="block text-4xl font-black text-white/10 mb-4 tracking-tighter">01</span>
                <h4 className="text-2xl font-bold mb-4">Composição Neuronal</h4>
                <p className="text-white/40 leading-relaxed">Nossa IA não repete padrões; ela os inventa com base na carga emocional da sua história.</p>
              </div>

              <div>
                <span className="block text-4xl font-black text-white/10 mb-4 tracking-tighter">02</span>
                <h4 className="text-2xl font-bold mb-4">Fidelidade Estúdio</h4>
                <p className="text-white/40 leading-relaxed">Arquivos Lossless (WAV 96kHz/24-bit) gerados nativamente para máxima imersão.</p>
              </div>

              <div>
                <span className="block text-4xl font-black text-white/10 mb-4 tracking-tighter">03</span>
                <h4 className="text-2xl font-bold mb-4">Licenciamento Eterno</h4>
                <p className="text-white/40 leading-relaxed">Sua música é sua. Sem taxas, sem renovações, sem burocracia. Propriedade total.</p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Concept;

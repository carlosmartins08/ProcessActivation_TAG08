import React from 'react';

const ServiceArchitecture: React.FC = () => {
  const pillars = [
    {
      title: "Construção e evolução do método (FIM)",
      description:
        "Todo mês, a TAG08 conduz o Framework de Implementação do Método (FIM), que contempla: construção ou refinamento do método operacional, definição da jornada mensal de aplicação, organização do conteúdo programático e priorização estratégica com base na realidade do negócio.",
      highlight: "O método é construído antes do ensino."
    },
    {
      title: "Ensino aplicado e acompanhamento especializado",
      description:
        "Com o método definido, a TAG08 conduz treinamentos práticos com especialistas, acompanha mensalmente a aplicação real, apoia a liderança e promove ajustes incrementais sempre com base na prática.",
      highlight: "Método, ensino e acompanhamento são inseparáveis."
    }
  ];

  return (
    <section id="pilares" className="py-24 bg-white border-t border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="section-label text-brand-lime mb-4">Arquitetura do serviço</p>
            <h2 className="section-heading text-4xl md:text-5xl">Dois pilares inseparáveis.</h2>
            <p className="section-copy text-slate-600 mt-4">A execução se sustenta em metodologias e acompanhamento contínuo que não funcionam isoladamente.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {pillars.map((pillar, idx) => (
              <article key={idx} className="bg-slate-900 text-white rounded-[30px] p-8 border border-white/5 shadow-xl">
                <h3 className="text-2xl font-black uppercase tracking-tight mb-4">{pillar.title}</h3>
                <p className="text-sm text-slate-200 leading-relaxed mb-6">{pillar.description}</p>
                <p className="text-xs font-black uppercase tracking-tight text-brand-lime">{pillar.highlight}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceArchitecture;

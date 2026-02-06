import React from 'react';

const SebraeRole: React.FC = () => {
  const positive = [
    "Produção de materiais educacionais e metodológicos.",
    "Criação de ativos didáticos.",
    "Apoio à estruturação de conteúdos de sustentação do método."
  ];

  const negative = [
    "Acompanhamento mensal.",
    "Construção do método.",
    "Treinamentos conduzidos pela TAG08.",
    "Governança da execução."
  ];

  return (
    <section id="sebrae" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="section-label text-brand-lime mb-2">Clareza</p>
            <h2 className="section-heading text-4xl">Onde o SEBRAE entra — e onde ele não entra.</h2>
            <p className="section-copy text-slate-600 mt-4 max-w-3xl mx-auto">
              O incentivo do SEBRAE atua como complemento estratégico para viabilizar a produção de materiais educacionais e metodológicos e potencializar a transferência de conhecimento.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <article className="bg-white rounded-[30px] border border-slate-200 p-8 shadow-sm space-y-6">
              <h3 className="text-xl font-black text-brand-black uppercase tracking-tight">O SEBRAE pode apoiar</h3>
              <ul className="space-y-3 text-slate-600 text-sm">
                {positive.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="w-2 h-2 mt-1 rounded-full bg-brand-lime"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="bg-white rounded-[30px] border border-slate-200 p-8 shadow-sm space-y-6">
              <h3 className="text-xl font-black text-brand-black uppercase tracking-tight">O SEBRAE não cobre</h3>
              <ul className="space-y-3 text-slate-600 text-sm">
                {negative.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="w-2 h-2 mt-1 rounded-full bg-slate-300"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <p className="text-center text-sm text-slate-500 mt-10">
            A TAG08 conduz o método. O SEBRAE viabiliza os materiais que sustentam esse método.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SebraeRole;

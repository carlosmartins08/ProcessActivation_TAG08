import React from 'react';

const ProcessPhases: React.FC = () => {
  const phases = [
    {
      title: "Mergulho Estratégico",
      description:
        "Nesta fase, a TAG08 transforma processos estruturados em um método ensinável.",
      steps: [
        "Definir o método acadêmico-operacional.",
        "Estruturar jornadas de aprendizagem.",
        "Identificar especialistas (“professores”) necessários.",
        "Direcionar materiais didáticos a serem produzidos.",
        "Definir critérios de acompanhamento da aplicação."
      ]
    },
    {
      title: "Co-criação e Estruturação",
      description:
        "Com o método definido, a TAG08 entra na fase de ativação prática.",
      steps: [
        "Consolidar o método operacional.",
        "Organizar a jornada de aplicação.",
        "Conduzir treinamentos especializados.",
        "Viabilizar materiais de apoio à execução (inclusive por incentivos como SEBRAE, quando aplicável).",
        "Acompanhar a execução prática no dia a dia."
      ]
    }
  ];

  return (
    <section id="como-funciona" className="py-24 bg-brand-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="section-label text-brand-lime mb-2">Do método ensinável à aplicação real</p>
            <h2 className="section-heading text-4xl">Como funciona</h2>
            <p className="section-copy text-slate-200 mt-4 max-w-3xl mx-auto">
              O Process Activation opera em duas fases, com objetivo claro: transformar a estrutura em capacidade operacional instalada.
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-10">
            {phases.map((phase, idx) => (
              <article key={phase.title} className="bg-white/5 border border-white/10 rounded-[40px] p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase tracking-[0.4em] text-brand-lime">
                    0{idx + 1}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.4em] text-white/60">
                    {idx === 0 ? "Semanas 1–2" : "Semanas 3–6"}
                  </span>
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tight">{phase.title}</h3>
                <p className="text-slate-300 text-sm">{phase.description}</p>
                <ul className="space-y-3 text-sm text-slate-100">
                  {phase.steps.map((step) => (
                    <li key={step} className="flex gap-3">
                      <span className="w-2 h-2 rounded-full bg-brand-lime mt-1"></span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessPhases;

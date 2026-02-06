import React from 'react';

const ProcessDefinition: React.FC = () => {
  return (
    <section id="ativacao" className="py-24 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center space-y-10">
          <p className="section-label text-brand-lime">Process Activation | TAG08</p>
          <h2 className="section-heading text-4xl md:text-5xl">
            Uma escola de operação empresarial aplicada.
          </h2>
          <p className="section-copy text-slate-300 text-lg md:text-xl">
            O Process Activation transforma processos estruturados em aprendizado aplicado, garantindo que a operação funcione com método, clareza e consistência. É o momento em que o processo deixa de ser técnico e passa a ser aprendido pela equipe — com acompanhamento e evolução contínua.
          </p>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <p className="text-xl md:text-2xl font-black text-white leading-snug">
              O foco deixa de ser “o processo” e passa a ser <span className="text-brand-lime">como ele é aplicado, sustentado e evoluído</span>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessDefinition;

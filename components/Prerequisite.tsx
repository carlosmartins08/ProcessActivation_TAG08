import React from 'react';

const Prerequisite: React.FC = () => {
  const exclusions = [
    "Não redesenha processos",
    "Não realiza novo diagnóstico",
    "Não substitui a fase de estruturação",
  ];

  return (
    <section id="pre-requisito" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-black uppercase tracking-[0.4em] text-brand-lime mb-2">Transparência</p>
            <h2 className="text-3xl font-black uppercase tracking-tight">Pré-requisito para contratação</h2>
          </div>
          <p className="text-lg text-slate-600 leading-relaxed text-center max-w-3xl mx-auto mb-8">
            O Process Activation | TAG08 é condicionado à contratação prévia do Process Intelligence | TAG08.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {exclusions.map((item) => (
              <div key={item} className="rounded-3xl bg-white border border-slate-200 p-6 text-center shadow-sm">
                <p className="text-sm font-black uppercase tracking-[0.3em] text-red-500 mb-4">Não é</p>
                <p className="text-slate-600 font-medium">{item}.</p>
              </div>
            ))}
          </div>
          <p className="text-center text-slate-500 italic mt-10">
            A função é ativar, ensinar, acompanhar e sustentar a estrutura já construída.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Prerequisite;

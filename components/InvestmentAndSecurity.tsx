
import React from 'react';

const InvestmentAndSecurity: React.FC = () => {
  return (
    <section id="investimento" className="py-24 bg-white border-t border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="section-label text-brand-lime">Investimento e modelo de parceria</p>
            <h2 className="section-heading text-3xl md:text-4xl">Investimento e modelo de parceria.</h2>
            <p className="section-copy text-slate-600 mt-4 max-w-3xl mx-auto">
              Valores claros para sustentar o método e o acompanhamento estratégico do Process Activation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <article className="rounded-[30px] border border-slate-200 p-8 text-center shadow-sm space-y-4">
              <p className="text-[10px] uppercase tracking-[0.4em] text-slate-500">Investimento mensal</p>
              <p className="text-4xl font-black text-brand-black">R$ 2.980,00</p>
              <p className="text-sm text-slate-500">Valor mensal para manter o método, treinamentos e acompanhamento.</p>
            </article>
            <article className="rounded-[30px] border border-slate-200 p-8 text-center shadow-sm space-y-4">
              <p className="text-[10px] uppercase tracking-[0.4em] text-slate-500">Aporte departamental</p>
              <p className="text-3xl font-black text-brand-black">R$ 3.600,00</p>
              <p className="text-sm text-slate-500">Quando aplicável, investimento adicional por projeto departamental.</p>
            </article>
          </div>

          <div className="rounded-[40px] bg-slate-900 text-white p-10 md:p-14 shadow-xl space-y-6 border border-white/5">
            <p className="text-2xl font-black uppercase tracking-tight">O que este investimento contempla</p>
            <ul className="text-sm text-slate-200 space-y-3">
              <li>Construção e evolução mensal do método operacional (fee mensal).</li>
              <li>Planejamento e condução de treinamentos especializados.</li>
              <li>Acompanhamento estratégico da aplicação prática.</li>
              <li>Apoio à liderança e governança da execução.</li>
            </ul>
          </div>

          <div className="mt-10 bg-white border border-slate-200 rounded-[30px] p-8 shadow-sm space-y-4">
            <p className="text-sm text-slate-500">
              Projetos incentivados possuem orçamento, escopo e prazos próprios; são tratados de forma independente do investimento mensal; não substituem o Process Activation; atuam como complemento estratégico ao serviço.
            </p>
            <p className="text-sm italic text-slate-600">
              O investimento mensal sustenta o método e o acompanhamento. O incentivo viabiliza os materiais que apoiam o método.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InvestmentAndSecurity;

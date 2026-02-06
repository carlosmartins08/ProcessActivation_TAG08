
import React from 'react';

const ClientResponsibilities: React.FC = () => {
  const tag08Role = [
    "Construtora e guardiã do método operacional.",
    "Orientadora estratégica da aplicação.",
    "Facilitadora do aprendizado e da adoção.",
    "Apoio à liderança na condução da execução."
  ];

  const clientRole = [
    "Garantir participação da liderança nas decisões estratégicas.",
    "Disponibilizar equipes para treinamentos e acompanhamentos.",
    "Aplicar internamente os métodos e orientações definidos.",
    "Fornecer informações e insumos necessários.",
    "Respeitar os tempos de aprendizado e adaptação."
  ];

  return (
    <section id="limites" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="section-label text-brand-lime mb-2">Confiança</p>
          <h2 className="section-heading text-4xl">Limites de responsabilidade e condições de sucesso.</h2>
          <p className="section-copy text-slate-600 max-w-3xl mx-auto mt-4">
            O Process Activation é uma assessoria estratégica que atua com ensino aplicado e acompanhamento da execução para ativar, sustentar e evoluir o método operacional da empresa.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-[40px] p-8 md:p-12 shadow-sm space-y-10">
          <div className="grid md:grid-cols-2 gap-8">
            <article>
              <h3 className="text-xl font-black uppercase tracking-tight text-brand-black mb-4">Natureza da atuação da TAG08</h3>
              <ul className="space-y-4 text-slate-600 text-sm">
                {tag08Role.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="w-2 h-2 rounded-full bg-brand-lime mt-1"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
            <article>
              <h3 className="text-xl font-black uppercase tracking-tight text-brand-black mb-4">Responsabilidades do cliente</h3>
              <ul className="space-y-4 text-slate-600 text-sm">
                {clientRole.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="w-2 h-2 rounded-full bg-slate-300 mt-1"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <div className="bg-slate-900 text-white rounded-3xl p-8">
            <p className="text-sm uppercase tracking-tight text-brand-lime mb-3">Aviso</p>
            <p className="text-sm leading-relaxed">
              O serviço não contempla a execução direta das atividades operacionais da empresa, nem substitui funções internas de gestão, coordenação ou operação.
            </p>
          </div>

          <div className="text-sm text-slate-500 italic">
            A ausência ou atraso nesses pontos pode impactar diretamente o ritmo do plano de trabalho e das entregas.
          </div>

          <p className="text-lg font-black uppercase tracking-tight text-center">
            O Process Activation entrega método, ensino aplicado e acompanhamento estratégico. A execução prática depende do engajamento, das decisões e da realidade operacional do cliente.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ClientResponsibilities;

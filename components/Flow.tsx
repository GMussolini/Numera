import React from 'react';
import { Reveal } from './ui/Reveal';

const STEPS = [
  { id: 1, title: "Planejamento", desc: "Cadastro de metas e rubricas orçamentárias." },
  { id: 2, title: "Licitação", desc: "Publicação de editais e sessões públicas." },
  { id: 3, title: "Homologação", desc: "Escolha do vencedor e validação documental." },
  { id: 4, title: "Contrato", desc: "Geração e assinatura digital com análise de IA." },
  { id: 5, title: "Execução", desc: "Emissão de OS, validação de NF e pagamentos." },
  { id: 6, title: "Auditoria", desc: "Acompanhamento em tempo real com logs." },
];

export const Flow: React.FC = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
        {/* Background grid line */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <Reveal width="100%">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">
              Do planejamento ao pagamento
            </h2>
            <p className="text-slate-600">Fluxo contínuo e integrado, sem perda de dados entre etapas.</p>
          </Reveal>
        </div>

        {/* Desktop Line */}
        <div className="hidden lg:block relative mt-32 mb-20">
          {/* Main connecting line */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-100 -translate-y-1/2 rounded-full"></div>
          <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-brand-blue via-brand-purple to-brand-green -translate-y-1/2 rounded-full opacity-30"></div>
          
          <div className="grid grid-cols-6 gap-4">
            {STEPS.map((step, idx) => (
              <Reveal key={step.id} delay={idx * 150} className="relative group">
                {/* Dot on line */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-[calc(50%+2px)] z-10">
                    <div className="w-5 h-5 rounded-full bg-white border-4 border-brand-blue group-hover:scale-150 transition-transform duration-300 shadow-lg"></div>
                </div>

                {/* Content alternates top/bottom */}
                <div className={`flex flex-col items-center text-center px-2 ${idx % 2 === 0 ? '-mt-32' : 'mt-12'}`}>
                  <div className={`p-4 rounded-xl bg-white shadow-lg border border-slate-100 w-full transition-transform duration-300 group-hover:-translate-y-2 mb-4 relative`}>
                     {/* Connector line to main line */}
                     <div className={`absolute left-1/2 -translate-x-1/2 w-0.5 h-8 bg-slate-200 ${idx % 2 === 0 ? '-bottom-8' : '-top-8'}`}></div>

                     <div className="text-4xl font-bold text-slate-100 absolute -top-4 -right-2 select-none z-0">{step.id}</div>
                     <h4 className="font-bold text-slate-900 relative z-10">{step.title}</h4>
                     <p className="text-xs text-slate-500 mt-2 relative z-10">{step.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Mobile Vertical Timeline */}
        <div className="lg:hidden space-y-8 relative pl-8 border-l-2 border-slate-100 ml-4">
            {STEPS.map((step, idx) => (
                <div key={step.id} className="relative">
                    <div className="absolute -left-[39px] top-0 w-5 h-5 rounded-full bg-white border-4 border-brand-blue"></div>
                    <Reveal delay={idx * 100}>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                            <span className="text-xs font-bold text-brand-blue uppercase tracking-wider">Passo 0{step.id}</span>
                            <h3 className="text-xl font-bold text-slate-900 mt-1 mb-2">{step.title}</h3>
                            <p className="text-slate-600 text-sm">{step.desc}</p>
                        </div>
                    </Reveal>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};
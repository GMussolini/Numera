import React from 'react';
import { ArrowRight, CheckCircle2, AlertTriangle, TrendingUp, MoreHorizontal } from 'lucide-react';
import { Reveal } from './ui/Reveal';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-50">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-blue/5 rounded-full blur-3xl" />
        <div className="absolute top-40 right-1/4 w-[600px] h-[600px] bg-brand-purple/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <div className="max-w-2xl">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-blue/10 text-brand-blue text-xs font-semibold uppercase tracking-wider mb-6 border border-brand-blue/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-blue opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-blue"></span>
                </span>
                Conforme Lei 14.133/2021
              </div>
            </Reveal>
            
            <Reveal delay={100}>
              <h1 className="text-4xl lg:text-6xl font-display font-bold text-slate-900 leading-[1.1] mb-6">
                Transforme a <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-purple">gestão pública</span> com inteligência artificial
              </h1>
            </Reveal>

            <Reveal delay={200}>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-lg">
                Numera: Inteligência que organiza. Do planejamento orçamentário ao pagamento, automatize processos e elimine erros em uma única plataforma.
              </p>
            </Reveal>

            <Reveal delay={300}>
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <a 
                  href="#contact"
                  className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white transition-all duration-200 bg-brand-blue rounded-full hover:bg-brand-darkBlue hover:shadow-lg hover:shadow-brand-blue/30 hover:-translate-y-1"
                >
                  Agendar demonstração
                  <ArrowRight className="ml-2 w-5 h-5" />
                </a>
                <a 
                  href="#features"
                  className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-slate-700 transition-all duration-200 bg-white border border-slate-200 rounded-full hover:bg-slate-50 hover:border-slate-300 hover:text-brand-blue"
                >
                  Conhecer funcionalidades
                </a>
              </div>
            </Reveal>

            <Reveal delay={400}>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500">
                 <div className="flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-brand-green" />
                    <span>LGPD Compliant</span>
                 </div>
                 <div className="flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-brand-green" />
                    <span>ISO 27001</span>
                 </div>
                 <div className="flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-brand-green" />
                    <span>Nuvem Segura</span>
                 </div>
              </div>
            </Reveal>
          </div>

          {/* Dashboard Mockup - Pure Tailwind CSS */}
          <Reveal delay={500} className="w-full">
            <div className="relative mx-auto w-full max-w-[600px] perspective-1000 group">
              {/* Glass container */}
              <div className="relative bg-white rounded-2xl shadow-2xl border border-slate-200/60 overflow-hidden transform transition-transform duration-700 hover:rotate-y-2 hover:scale-[1.01]">
                {/* Mockup Header */}
                <div className="h-10 bg-slate-50 border-b border-slate-100 flex items-center px-4 gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400/80"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-400/80"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400/80"></div>
                  </div>
                  <div className="ml-4 flex-1 h-5 bg-slate-200/50 rounded-md w-1/3 max-w-[200px]"></div>
                </div>

                {/* Mockup Body */}
                <div className="flex h-[380px]">
                  {/* Sidebar */}
                  <div className="w-16 sm:w-48 bg-slate-900 border-r border-slate-100 hidden sm:flex flex-col p-4 gap-4">
                     <div className="h-8 w-8 rounded bg-brand-blue mb-4"></div>
                     <div className="space-y-3">
                        <div className="h-2 w-20 bg-slate-700 rounded opacity-50"></div>
                        <div className="h-2 w-24 bg-slate-700 rounded opacity-50"></div>
                        <div className="h-2 w-16 bg-slate-700 rounded opacity-50"></div>
                        <div className="h-2 w-20 bg-brand-blue rounded"></div>
                        <div className="h-2 w-12 bg-slate-700 rounded opacity-50"></div>
                     </div>
                  </div>

                  {/* Main Content Area */}
                  <div className="flex-1 bg-slate-50/50 p-6 flex flex-col gap-6">
                    {/* Header Row */}
                    <div className="flex justify-between items-end">
                        <div>
                            <div className="h-2 w-24 bg-slate-300 rounded mb-2"></div>
                            <div className="h-6 w-48 bg-slate-800 rounded"></div>
                        </div>
                        <div className="h-8 w-24 bg-brand-green/10 text-brand-green rounded flex items-center justify-center text-xs font-bold border border-brand-green/20">
                            Em dia
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                             <div className="flex justify-between mb-2">
                                <div className="h-2 w-12 bg-slate-300 rounded"></div>
                                <TrendingUp className="w-4 h-4 text-brand-green" />
                             </div>
                             <div className="text-2xl font-bold text-slate-800">R$ 4.2M</div>
                             <div className="text-xs text-slate-400 mt-1">Executado (65%)</div>
                             <div className="w-full bg-slate-100 h-1.5 rounded-full mt-2 overflow-hidden">
                                <div className="bg-brand-blue h-full w-[65%]"></div>
                             </div>
                        </div>
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                             <div className="flex justify-between mb-2">
                                <div className="h-2 w-12 bg-slate-300 rounded"></div>
                                <AlertTriangle className="w-4 h-4 text-amber-500" />
                             </div>
                             <div className="text-2xl font-bold text-slate-800">12</div>
                             <div className="text-xs text-slate-400 mt-1">Licitações Abertas</div>
                             <div className="flex -space-x-2 mt-2">
                                <div className="w-6 h-6 rounded-full bg-slate-200 border-2 border-white"></div>
                                <div className="w-6 h-6 rounded-full bg-slate-300 border-2 border-white"></div>
                                <div className="w-6 h-6 rounded-full bg-slate-400 border-2 border-white"></div>
                             </div>
                        </div>
                    </div>

                    {/* Table Area */}
                    <div className="bg-white rounded-xl shadow-sm border border-slate-100 flex-1 p-4 overflow-hidden relative">
                        <div className="flex justify-between items-center mb-4">
                            <div className="h-3 w-32 bg-slate-800 rounded"></div>
                            <MoreHorizontal className="w-4 h-4 text-slate-300" />
                        </div>
                        <div className="space-y-3">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex items-center gap-4 py-2 border-b border-slate-50 last:border-0">
                                    <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center">
                                        <div className="w-4 h-4 rounded-full border-2 border-slate-300"></div>
                                    </div>
                                    <div className="flex-1">
                                        <div className="h-2.5 w-24 bg-slate-700 rounded mb-1.5"></div>
                                        <div className="h-2 w-16 bg-slate-300 rounded"></div>
                                    </div>
                                    <div className="h-6 w-16 bg-brand-purple/10 rounded-full"></div>
                                </div>
                            ))}
                        </div>
                        
                        {/* Floating IA Alert */}
                        <div className="absolute bottom-4 right-4 bg-slate-900 text-white p-3 rounded-lg shadow-xl flex gap-3 items-start max-w-[200px] animate-bounce-slow">
                            <div className="bg-brand-purple p-1.5 rounded-md mt-0.5">
                                <CheckCircle2 size={12} className="text-white" />
                            </div>
                            <div>
                                <div className="text-xs font-semibold text-brand-purple mb-0.5">IA Numera</div>
                                <div className="text-[10px] leading-tight text-slate-300">Contrato #4902 verificado e aprovado.</div>
                            </div>
                        </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Decorative elements behind mockup */}
              <div className="absolute -z-10 -bottom-6 -right-6 w-full h-full bg-brand-blue/5 rounded-2xl transform rotate-3"></div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
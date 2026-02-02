import React from 'react';
import { PROBLEMS } from '../constants';
import { ArrowDown, CheckCircle } from 'lucide-react';
import { Reveal } from './ui/Reveal';

export const ProblemSolution: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Problems Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal width="100%">
            <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">
              Os desafios da gestão pública que você conhece bem
            </h2>
            <p className="text-lg text-slate-600">
              A ineficiência administrativa custa caro. Veja se você se identifica com esses cenários.
            </p>
          </Reveal>
        </div>

        {/* Problem Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {PROBLEMS.map((problem, idx) => (
            <Reveal key={idx} delay={idx * 100}>
              <div className="h-full p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-red-200 hover:shadow-lg hover:shadow-red-500/5 transition-all duration-300 group">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <problem.icon className="w-6 h-6 text-red-500" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-3">{problem.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{problem.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Transition Arrow */}
        <div className="flex justify-center mb-12">
          <div className="p-3 bg-slate-50 rounded-full border border-slate-200">
            <ArrowDown className="w-6 h-6 text-slate-400 animate-bounce" />
          </div>
        </div>

        {/* Solution Statement */}
        <div className="relative rounded-3xl overflow-hidden bg-brand-dark p-8 md:p-12 text-center shadow-2xl shadow-brand-blue/20">
            {/* Background Gradients */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-blue/20 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-purple/20 rounded-full blur-[100px] pointer-events-none" />
            
            <Reveal width="100%">
                <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
                    A Numera resolve tudo isso em uma única plataforma
                </h2>
                <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-12 mt-8">
                    <div className="flex items-center gap-3 text-slate-200 bg-white/5 px-6 py-3 rounded-full border border-white/10 backdrop-blur-sm">
                        <CheckCircle className="text-brand-green w-5 h-5" />
                        <span className="font-medium">Automação Total</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-200 bg-white/5 px-6 py-3 rounded-full border border-white/10 backdrop-blur-sm">
                        <CheckCircle className="text-brand-green w-5 h-5" />
                        <span className="font-medium">Segurança Jurídica</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-200 bg-white/5 px-6 py-3 rounded-full border border-white/10 backdrop-blur-sm">
                        <CheckCircle className="text-brand-green w-5 h-5" />
                        <span className="font-medium">Economia Real</span>
                    </div>
                </div>
            </Reveal>
        </div>

      </div>
    </section>
  );
};
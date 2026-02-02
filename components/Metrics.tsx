import React from 'react';
import { STATS } from '../constants';
import { Reveal } from './ui/Reveal';

export const Metrics: React.FC = () => {
  return (
    <section id="stats" className="py-20 bg-brand-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
            <Reveal width="100%">
              <h2 className="text-3xl font-display font-bold mb-4">Resultados que você pode medir</h2>
              <p className="text-slate-400">Impacto real na eficiência da administração pública.</p>
            </Reveal>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat, idx) => (
            <Reveal key={idx} delay={idx * 100}>
              <div className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors">
                <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-brand-green to-teal-200 mb-2 font-display">
                  {stat.value}
                </div>
                <div className="text-lg font-semibold text-white mb-1">{stat.label}</div>
                <div className="text-sm text-slate-400">{stat.description}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
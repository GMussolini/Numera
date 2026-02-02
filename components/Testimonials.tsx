import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';
import { Reveal } from './ui/Reveal';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
            <Reveal width="100%">
                <h2 className="text-3xl font-display font-bold text-slate-900">Quem já confia na Numera</h2>
            </Reveal>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <Reveal key={idx} delay={idx * 100}>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 h-full flex flex-col relative">
                <Quote className="absolute top-6 right-6 text-brand-blue/10 w-10 h-10" />
                <div className="flex-1">
                    <p className="text-slate-700 italic leading-relaxed mb-6">"{t.quote}"</p>
                </div>
                <div className="flex items-center gap-4 mt-auto pt-6 border-t border-slate-100">
                    <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold text-sm">
                        {t.author.charAt(0)}
                    </div>
                    <div>
                        <div className="font-bold text-slate-900 text-sm">{t.author}</div>
                        <div className="text-xs text-slate-500">{t.role}, <span className="text-brand-blue">{t.organization}</span></div>
                    </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
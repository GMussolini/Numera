import React, { useState } from 'react';
import { FAQS } from '../constants';
import { ChevronDown } from 'lucide-react';
import { Reveal } from './ui/Reveal';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
            <Reveal width="100%">
                <h2 className="text-3xl font-display font-bold text-slate-900">Perguntas Frequentes</h2>
            </Reveal>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, idx) => (
            <Reveal key={idx} delay={idx * 50}>
                <div className="border border-slate-200 rounded-lg overflow-hidden">
                <button
                    onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                    className="w-full flex justify-between items-center p-5 bg-white hover:bg-slate-50 transition-colors text-left focus:outline-none"
                >
                    <span className="font-semibold text-slate-800">{faq.question}</span>
                    <ChevronDown 
                    className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${
                        openIndex === idx ? 'rotate-180' : ''
                    }`} 
                    />
                </button>
                <div 
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openIndex === idx ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                >
                    <div className="p-5 pt-0 text-slate-600 bg-white border-t border-slate-100">
                    {faq.answer}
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
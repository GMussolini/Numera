import React, { useState } from 'react';
import { ArrowRight, Lock, Check } from 'lucide-react';
import { Reveal } from './ui/Reveal';

export const CTA: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Logic to send form data would go here
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-brand-blue to-brand-darkBlue relative overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-green/10 rounded-full blur-3xl pointer-events-none -translate-x-1/3 translate-y-1/3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="text-white">
            <Reveal>
                <h2 className="text-4xl lg:text-5xl font-display font-bold mb-6">
                Pronto para modernizar sua gestão pública?
                </h2>
                <p className="text-blue-100 text-lg mb-8 leading-relaxed">
                Agende uma demonstração gratuita e veja como a Numera pode eliminar a burocracia e garantir 100% de conformidade no seu órgão.
                </p>

                <ul className="space-y-4 mb-8">
                    {["Demonstração 100% personalizada", "Sem compromisso financeiro", "Consultoria gratuita de 30 minutos"].map((item, i) => (
                        <li key={i} className="flex items-center gap-3">
                            <div className="bg-brand-green/20 p-1 rounded-full">
                                <Check className="w-4 h-4 text-brand-green" />
                            </div>
                            <span className="font-medium">{item}</span>
                        </li>
                    ))}
                </ul>
            </Reveal>
          </div>

          <Reveal delay={200}>
            <div className="bg-white rounded-2xl p-8 shadow-2xl shadow-black/20">
                {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                    <h3 className="text-2xl font-bold text-slate-900 mb-6">Agendar Demonstração</h3>
                    
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Nome completo</label>
                        <input type="text" required className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none transition-all" placeholder="Seu nome" />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">E-mail institucional</label>
                        <input type="email" required className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none transition-all" placeholder="seu.email@orgao.gov.br" />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Telefone</label>
                            <input type="tel" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none transition-all" placeholder="(00) 00000-0000" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Órgão</label>
                            <input type="text" required className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none transition-all" placeholder="Prefeitura/Empresa" />
                        </div>
                    </div>

                    <button type="submit" className="w-full py-4 bg-brand-blue hover:bg-brand-darkBlue text-white font-bold rounded-lg shadow-lg shadow-brand-blue/25 transition-all flex items-center justify-center gap-2 mt-2">
                        Solicitar Agendamento
                        <ArrowRight className="w-5 h-5" />
                    </button>

                    <div className="flex items-center justify-center gap-2 text-xs text-slate-400 mt-4">
                        <Lock className="w-3 h-3" />
                        <span>Seus dados estão protegidos. LGPD Compliant.</span>
                    </div>
                </form>
                ) : (
                    <div className="text-center py-12">
                        <div className="w-16 h-16 bg-brand-green/10 text-brand-green rounded-full flex items-center justify-center mx-auto mb-4">
                            <Check className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-2">Solicitação Enviada!</h3>
                        <p className="text-slate-600">Nossa equipe entrará em contato em breve para agendar sua demonstração.</p>
                        <button onClick={() => setSubmitted(false)} className="mt-6 text-brand-blue font-semibold hover:underline">Voltar</button>
                    </div>
                )}
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
};
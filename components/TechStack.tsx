import React from 'react';
import { Reveal } from './ui/Reveal';

export const TechStack: React.FC = () => {
  const techs = [".NET 9", "React / Next.js", "SQL Server", "Azure Cloud", "ICP-Brasil", "OpenAI / GPT-4"];

  return (
    <section id="tech" className="py-16 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Reveal width="100%">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-400 mb-8">
            Construído com tecnologia de ponta
            </h3>
            <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {techs.map((tech, idx) => (
                <span 
                key={idx}
                className="px-6 py-3 rounded-full bg-slate-50 text-slate-700 font-medium border border-slate-200 shadow-sm"
                >
                {tech}
                </span>
            ))}
            </div>
        </Reveal>
      </div>
    </section>
  );
};
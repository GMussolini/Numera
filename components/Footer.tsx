import React from 'react';
import { COMPANY_INFO } from '../constants';
import { Linkedin, Youtube, Shield } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-blue to-brand-purple flex items-center justify-center text-white">
                  <span className="font-display font-bold text-lg">N</span>
                </div>
                <span className="font-display font-bold text-xl text-white tracking-tight">{COMPANY_INFO.name}</span>
            </div>
            <p className="text-slate-400 mb-6 max-w-sm">
              {COMPANY_INFO.slogan}. Transformando a gestão pública com tecnologia, transparência e inteligência artificial.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-blue transition-colors text-white">
                <Linkedin size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-red-600 transition-colors text-white">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Produto</h4>
            <ul className="space-y-2">
              <li><a href="#features" className="hover:text-brand-blue transition-colors">Funcionalidades</a></li>
              <li><a href="#tech" className="hover:text-brand-blue transition-colors">Tecnologia</a></li>
              <li><a href="#stats" className="hover:text-brand-blue transition-colors">Resultados</a></li>
              <li><a href="#" className="hover:text-brand-blue transition-colors">Integrações</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Contato</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-brand-green rounded-full"></span>
                Suporte Comercial
              </li>
              <li>{COMPANY_INFO.contact.email}</li>
              <li>{COMPANY_INFO.contact.phone}</li>
              <li className="pt-4 flex items-center gap-2 text-xs text-slate-500">
                <Shield size={12} />
                Políticas de Segurança
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <div>
            © 2026 {COMPANY_INFO.name}. Todos os direitos reservados.
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
            <a href="#" className="hover:text-white transition-colors">Termos</a>
            <a href="#" className="hover:text-white transition-colors">LGPD</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
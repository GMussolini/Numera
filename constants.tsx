import { 
  FileText, BarChart3, Scale, Search, ShieldCheck, 
  Zap, Users, Landmark, Building2, Briefcase
} from 'lucide-react';
import { Feature, FAQItem, Testimonial, Persona, Stat } from './types';

export const COMPANY_INFO = {
  name: "Numera",
  slogan: "Inteligência que organiza",
  contact: {
    email: "contato@numera.com.br",
    phone: "(11) 9999-9999"
  }
};

export const PROBLEMS = [
  {
    title: "Burocracia travada",
    description: "Processos manuais, retrabalho e documentos perdidos que atrasam licitações.",
    icon: FileText
  },
  {
    title: "Orçamento sem controle",
    description: "Dificuldade em rastrear rubricas, gerando riscos de estouros orçamentários.",
    icon: BarChart3
  },
  {
    title: "Risco de não conformidade",
    description: "Complexidade em seguir todas as exigências da nova Lei 14.133/2021.",
    icon: Scale
  },
  {
    title: "Falta de transparência",
    description: "Auditoria complexa e prestação de contas trabalhosa para órgãos de controle.",
    icon: Search
  }
];

export const FEATURES: Feature[] = [
  {
    title: "Planejamento e Orçamento",
    description: "Crie metas e rubricas (buckets). Controle automático de saldos e PCA integrado.",
    icon: BarChart3
  },
  {
    title: "Processo Licitatório",
    description: "Todas as modalidades. Publicação automática no PNCP e sessão pública eletrônica.",
    icon: Landmark
  },
  {
    title: "Gestão Contratual",
    description: "Geração automática, assinatura ICP-Brasil e controle de vigência e aditivos.",
    icon: FileText
  },
  {
    title: "Análise com IA",
    description: "IA verifica conformidade legal, detecta riscos e sugere ajustes contratuais.",
    icon: Zap
  },
  {
    title: "Execução Financeira",
    description: "Empenho, liquidação e pagamento automatizados com validação de NF.",
    icon: Scale
  },
  {
    title: "Auditoria e Compliance",
    description: "Logs imutáveis, trilhas de auditoria completas e relatórios para TCU/CGU.",
    icon: ShieldCheck
  }
];

export const STATS: Stat[] = [
  { value: "70%", label: "Menos tempo", description: "em processos licitatórios" },
  { value: "100%", label: "Conformidade", description: "com a Lei 14.133/2021" },
  { value: "0", label: "Retrabalho", description: "com automação inteligente" },
  { value: "24/7", label: "Auditoria", description: "transparência total em tempo real" }
];

export const PERSONAS: Persona[] = [
  {
    title: "Organizações Sociais",
    description: "Gestão otimizada de contratos de saúde, educação e assistência.",
    iconName: "Users"
  },
  {
    title: "Prefeituras",
    description: "Controle total de licitações e orçamento municipal em uma tela.",
    iconName: "Landmark"
  },
  {
    title: "Autarquias",
    description: "Compliance e prestação de contas simplificada para fundações.",
    iconName: "Building2"
  },
  {
    title: "Empresas Públicas",
    description: "Governança corporativa e transparência de ponta a ponta.",
    iconName: "Briefcase"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Reduzimos 60% do tempo gasto em licitações e eliminamos erros manuais.",
    author: "João Silva",
    role: "Diretor Administrativo",
    organization: "OS Saúde Modelo"
  },
  {
    quote: "A análise de IA nos salvou de cláusulas problemáticas que passariam despercebidas.",
    author: "Maria Santos",
    role: "Procuradora Jurídica",
    organization: "Prefeitura XYZ"
  },
  {
    quote: "Finalmente temos controle total do orçamento em tempo real.",
    author: "Carlos Oliveira",
    role: "Gestor Financeiro",
    organization: "Fundação ABC"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "O sistema é realmente conforme a Lei 14.133/2021?",
    answer: "Sim, 100%. Todas as validações e fluxos seguem rigorosamente a nova lei de licitações, garantindo segurança jurídica."
  },
  {
    question: "Preciso de treinamento para usar?",
    answer: "O sistema é intuitivo, mas oferecemos treinamento completo e suporte técnico dedicado para sua equipe."
  },
  {
    question: "Como funciona a integração com o PNCP?",
    answer: "Totalmente automática. Publicações e atualizações são enviadas diretamente ao portal sem intervenção manual."
  },
  {
    question: "Meus dados estão seguros?",
    answer: "Sim. Usamos criptografia de ponta, backups automáticos e somos totalmente conformes com a LGPD e ISO 27001."
  },
  {
    question: "Qual o prazo de implementação?",
    answer: "De 2 a 4 semanas, dependendo do volume de dados e customizações necessárias para seu órgão."
  }
];
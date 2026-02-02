import { LucideIcon } from 'lucide-react';

export interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Stat {
  value: string;
  label: string;
  description?: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  organization: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Persona {
  title: string;
  description: string;
  iconName: string; 
}
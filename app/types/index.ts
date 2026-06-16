export interface Service {
  id: number;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  icon: string;
}

export interface PortfolioItem {
  id: number;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  icon: string;
  color: string;
}

export interface PricingPlan {
  id: number;
  name: string;
  nameEn: string;
  price: string;
  period: string;
  periodEn: string;
  features: string[];
  featuresEn: string[];
  badge?: string;
  badgeEn?: string;
  popular?: boolean;
}

export interface Testimonial {
  id: number;
  text: string;
  textEn: string;
  author: string;
  company: string;
  companyEn: string;
  rating: number;
}

export interface Stat {
  id: number;
  number: string;
  label: string;
  labelEn: string;
  suffix?: string;
}

export interface FAQItem {
  id: number;
  question: string;
  questionEn: string;
  answer: string;
  answerEn: string;
}

export interface BlogPost {
  id: number;
  title: string;
  titleEn: string;
  excerpt: string;
  excerptEn: string;
  date: string;
  category: string;
  categoryEn: string;
  image: string;
  featured?: boolean;
}

export type Language = "es" | "en";

export interface ServiceDetail {
  title: string;
  items: string[];
}

export interface ServiceItem {
  id: string;
  category: string; // e.g., 'Website Design', 'SEO', 'Google Ads', 'Social Media', 'Branding', 'AI Marketing'
  description: string;
  iconName: string; // lucide icon identifier
  details: string[];
  gradient: string;
}

export interface StatItem {
  number: number;
  suffix: string;
  label: string;
  description: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  badge: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  beforeUrl: string;
  afterUrl: string;
  beforeStats: string;
  afterStats: string;
  metricLabel: string;
  description: string;
}

export interface IndustryItem {
  id: string;
  name: string;
  iconName: string;
  color: string;
  badge: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatarUrl: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

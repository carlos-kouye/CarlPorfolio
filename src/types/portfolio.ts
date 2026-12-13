export type AppRoute =
  | '/'
  | '/services'
  | '/offres'
  | '/realisations'
  | '/blog'
  | '/contact'
  | '/admin';

export interface ServiceItem {
  id: string;
  order: number;
  slug: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  icon: string;
  features: string[];
  technologies: string[];
  visible: boolean;
  updatedAt?: string;
}

export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export interface ProjectResult {
  value: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  serviceSlug: string;
  serviceLabel: string;
  subCategory?: string;
  title: string;
  summary: string;
  description: string;
  client: string;
  date: string;
  duration: string;
  technologies: string[];
  challenges: ProjectChallenge[];
  results: ProjectResult[];
  imageUrl: string;
  gallery?: string[];
  liveUrl?: string;
  featured?: boolean;
  updatedAt?: string;
}

export interface ArticleItem {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  imageUrl: string;
  featured: boolean;
  published: boolean;
  updatedAt?: string;
}

export interface OfferFeature {
  label: string;
  included: boolean;
}

export interface OfferItem {
  id: string;
  category: 'web' | 'tunnel' | 'design' | 'formations' | 'app-seo';
  tier: string;
  title: string;
  price: string;
  currency?: string;
  description: string;
  features: OfferFeature[];
  popular?: boolean;
  order: number;
  updatedAt?: string;
}

export type MessageStatus = 'nouveau' | 'lu' | 'repondu' | 'archive';

export interface ContactMessageItem {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  requestedService: string;
  budget: string;
  message: string;
  status: MessageStatus;
  adminNote?: string;
  createdAt: string;
}

export interface SiteVisitItem {
  id: string;
  path: string;
  dateKey: string;
  device: 'desktop' | 'mobile' | 'tablet';
  referrer: string;
  sessionId: string;
  createdAt: string;
}

export interface NewsletterSubscriberItem {
  id: string;
  email: string;
  createdAt: string;
}

export interface TimelineEntry {
  period: string;
  title: string;
  institution: string;
  description: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

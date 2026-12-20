export interface QuizOption {
  label: string;
  notice?: string;
}

export interface QuizStep {
  question: string;
  options: QuizOption[];
}

export interface SituationCard {
  title: string;
  description: string;
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export interface ObjectionItem {
  question: string;
  answer: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface LandingSeo {
  title: string;
  description: string;
  canonical: string;
  ogImage: string;
  noindex: boolean;
}

export interface LandingConfig {
  slug: 'previdenciario' | 'civil' | 'familia';
  areaName: string;
  eyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  trustBadges: string[];
  situationsTitle: string;
  situationsSubtitle: string;
  situations: SituationCard[];
  urgency: {
    title: string;
    description: string;
    highlightNumber: string;
    highlightLabel: string;
    ctaText: string;
  };
  howItWorksTitle: string;
  howItWorks: StepItem[];
  objectionsTitle: string;
  objections: ObjectionItem[];
  documentsTitle: string;
  documentsSubtitle: string;
  documents: string[];
  faqTitle: string;
  faq: FaqItem[];
  finalCta: {
    title: string;
    subtitle: string;
    quizButtonText: string;
    whatsappButtonText: string;
  };
  quiz: {
    title: string;
    subtitle: string;
    steps: [QuizStep, QuizStep, QuizStep];
    submitText: string;
    consentText: string;
  };
  seo: LandingSeo;
}

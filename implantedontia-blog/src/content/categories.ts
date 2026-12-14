export interface Category {
  slug: string;
  name: string;
  description: string;
}

export const CATEGORIES: Record<string, Category> = {
  'implantes-dentarios': {
    slug: 'implantes-dentarios',
    name: 'Implantes Dentários',
    description: 'Tudo sobre como funcionam os implantes unitários, múltiplos e cuidados.',
  },
  'protese-fixa': {
    slug: 'protese-fixa',
    name: 'Prótese Fixa',
    description: 'Alternativas à prótese móvel para quem busca mais conforto ao mastigar e sorrir.',
  },
  'saude-bucal': {
    slug: 'saude-bucal',
    name: 'Saúde Bucal',
    description: 'Orientações gerais de prevenção, higienização e acompanhamento odontológico.',
  },
};

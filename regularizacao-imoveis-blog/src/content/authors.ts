export interface Author {
  slug: string;
  name: string;
  role: string;
  bio: string;
}

export const AUTHORS: Record<string, Author> = {
  'equipe-regulariza-real': {
    slug: 'equipe-regulariza-real',
    name: 'Equipe Regulariza Real',
    role: 'Conteúdo informativo — Revisão técnica pendente',
    bio: 'Artigos didáticos sobre regularização de imóveis residenciais e comerciais em São Paulo.',
  },
};

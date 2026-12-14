export interface Author {
  slug: string;
  name: string;
  role: string;
  bio: string;
}

export const AUTHORS: Record<string, Author> = {
  'equipe-implante-real': {
    slug: 'equipe-implante-real',
    name: 'Equipe Implante Real',
    role: 'Conteúdo informativo — Revisão técnica pendente',
    bio: 'Artigos educativos elaborados para orientar pacientes sobre saúde bucal, implantes dentários e reabilitação oral com clareza e responsabilidade.',
  },
};

export interface Category {
  slug: string;
  name: string;
  description: string;
}

export const CATEGORIES: Record<string, Category> = {
  'escritura-e-registro': {
    slug: 'escritura-e-registro',
    name: 'Escritura e Registro',
    description: 'Orientações sobre matrícula, escritura pública e registro de imóveis em cartório.',
  },
  'prefeitura-e-habite-se': {
    slug: 'prefeitura-e-habite-se',
    name: 'Prefeitura e Habite-se',
    description: 'Aprovação de plantas, regularização de área construída e Habite-se em São Paulo.',
  },
  'usucapiao-e-inventario': {
    slug: 'usucapiao-e-inventario',
    name: 'Usucapião e Inventário',
    description: 'Caminhos para regularizar a posse e transferência de imóveis.',
  },
};

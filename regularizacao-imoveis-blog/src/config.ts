/* ============================================================================
   CONFIGURAÇÃO CENTRALIZADA — BLOG REGULARIZA REAL (BLOG FACTORY V2)
   ----------------------------------------------------------------------------
   Tudo que é variável do negócio fica aqui. Conteúdo editorial (artigos,
   autores, categorias) fica em src/content/.
   ========================================================================== */

export const LP_ID = import.meta.env.VITE_LP_ID || 'regularizacao-imoveis-blog-v2';
export const LEAD_API_URL = import.meta.env.VITE_LEAD_API_URL || '';
export const SITE_URL = import.meta.env.VITE_SITE_URL || '';

export const BRAND_NAME = 'Regulariza Real';
export const BRAND_LEGAL_NAME = 'Regulariza Real Ltda.';
export const BRAND_SLOGAN = 'Respeito e Compromisso é o Nosso Maior Patrimônio';
export const BRAND_CITY = 'São Paulo · Capital';
export const LOGO_PATH = ''; // Ex.: '/images/logo.png' — vazio usa logotipo provisório

export const WHATSAPP_NUMBER = '5511999999999';

export const WHATSAPP_MESSAGES = {
  header: 'Olá! Vim pelo site da {marca} e gostaria de agendar uma análise do meu imóvel.',
  hero: 'Olá! Gostaria de falar com um especialista da {marca}.',
  floating: 'Olá! Precisa regularizar seu imóvel em São Paulo?',
  contact: 'Olá! Preenchi o contato no site da {marca}.',
  post: (titulo: string) =>
    `Olá! Li o artigo "${titulo}" no Blog da ${BRAND_NAME} e gostaria de tirar uma dúvida.`,
};

export const THEME = {
  dark: '#0B253C',       // Azul-petróleo institucional
  primary: '#133B5C',    // Azul patrimonial
  accent: '#D97706',     // Dourado patrimonial
  button: '#059669',     // Esmeralda de conversão
  buttonHover: '#047857',
  background: '#F8FAFC',
};

export const NAV_ITEMS = [
  { label: 'Início', href: '/' },
  { label: 'Benefícios', href: '/#beneficios' },
  { label: 'Como Funciona', href: '/#como-funciona' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contato', href: '/contato' },
];

export const SOCIAL_LINKS = {
  facebook: 'https://facebook.com/implante-real/',
  instagram: 'https://instagram.com/implante-real/',
  linkedin: 'https://linkedin.com/in/implante-real/',
  youtube: 'https://youtube.com/implante-real/',
  x: '',
  tiktok: '',
};

export const BLOG_CONFIG = {
  name: 'Blog Regulariza Real',
  description:
    'Conteúdo didático e direto sobre regularização de imóveis residenciais e comerciais em São Paulo.',
  basePath: '/blog',
  postsPerPage: 6,
  showAuthorBox: true,
  showRelatedPosts: true,
  showShareButtons: true,
  showToc: true,
  informativeNotice:
    'Aviso: Este conteúdo tem caráter informativo e educativo. Cada imóvel possui particularidades documentais que devem ser analisadas individualmente.',
};

export const HERO_DATA = {
  badge: `${BRAND_NAME} · ${BRAND_CITY}`,
  titleLine1: 'REGULARIZE SEU IMÓVEL',
  titleLine2: 'com segurança jurídica',
  rotatingPhraseColor: '#184d79ff',
  rotatingPhraseShadow: '0 2px 6px rgba(3, 16, 27, 0.14)',
  rotatingPhrases: [
    'Seu imóvel não tem escritura ou averbação em cartório?',
    'Precisa de Habite-se ou aprovação de planta na Prefeitura de SP?',
    'Quer vender ou financiar o imóvel, mas a documentação trava?',
    'Construiu ou reformou sem regularizar a área construída?',
    'Busca orientação clara para imóveis residenciais ou comerciais?',
    'Agende uma análise documental com nossa equipe.',
  ],
  subtitle:
    'Orientação especializada em regularização de imóveis residenciais e comerciais em São Paulo (Capital), com transparência em cada etapa.',
  primaryCta: 'Solicitar análise do imóvel',
  secondaryCta: 'Fale com um especialista',
  image:
    'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
  imageAlt: 'Imóvel residencial e comercial regularizado em São Paulo',
  overlayColor: '#0B253C',
  overlayOpacity: 0.60,
  highlights: [
    'Atendimento em São Paulo - Capital',
    'Análise documental individualizada',
    'Transparência em cartório e prefeitura',
  ],
};

export const TRUST_ITEMS = [
  'Atendimento direto e didático',
  'Análise do seu imóvel',
  'Transparência em cada etapa',
  'Segurança patrimonial',
];

export const BENEFITS_DATA = [
  {
    title: 'Valorização do patrimônio',
    description: 'Imóveis com matrícula e averbação em dia têm maior liquidez e segurança na venda.',
  },
  {
    title: 'Possibilidade de financiamento',
    description: 'A documentação regularizada permite operações de crédito e financiamento bancário.',
  },
  {
    title: 'Tranquilidade jurídica',
    description: 'Evite multas, entraves em inventários e problemas futuros junto à Prefeitura e Cartório.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Diagnóstico documental',
    description: 'Levantamento da matrícula, IPTU, planta e situação atual do imóvel.',
  },
  {
    step: '02',
    title: 'Plano de regularização',
    description: 'Definição do caminho técnico e jurídico junto à Prefeitura ou Cartório.',
  },
  {
    step: '03',
    title: 'Protocolo e acompanhamento',
    description: 'Condução dos processos administrativos e exigências até a conclusão.',
  },
  {
    step: '04',
    title: 'Imóvel regularizado',
    description: 'Entrega da documentação atualizada para sua segurança patrimonial.',
  },
];

export const CONTACT_INFO = {
  address: 'Av. Paulista, 100 - Bela Vista - São Paulo - SP',
  hours: 'Segunda a Sexta: 09:00h às 17:00h',
  phone: '',
  email: 'contato@regularizareal.com.br (Informar)',
  cnpj: '',
  professionalReg: '',
};

export const FORM_CONFIG = {
  version: '2.0',
  title: 'Solicite uma análise do seu imóvel',
  subtitle: 'Preencha em 30 segundos. Retornamos pelo WhatsApp.',
  submitText: 'Enviar solicitação',
  requireConsent: true,
  consentText: 'Li e concordo com o aviso de privacidade (LGPD) para retorno desta solicitação.',
  fields: [
    {
      name: 'nome',
      label: 'Nome completo',
      type: 'text' as const,
      required: true,
      placeholder: 'Ex.: Carlos Henrique Souza',
      enabled: true,
    },
    {
      name: 'telefone',
      label: 'WhatsApp com DDD',
      type: 'tel' as const,
      required: true,
      placeholder: '(11) 99999-9999',
      enabled: true,
    },
    {
      name: 'email',
      label: 'E-mail (opcional)',
      type: 'email' as const,
      required: false,
      placeholder: 'seuemail@exemplo.com',
      enabled: true,
    },
    {
      name: 'situacao',
      label: 'Situação do imóvel',
      type: 'select' as const,
      required: true,
      placeholder: 'Selecione uma opção',
      enabled: true,
      options: [
        'Imóvel sem escritura / contrato de compra e venda',
        'Construção ou reforma sem averbação / Habite-se',
        'Usucapião urbano (residencial ou comercial)',
        'Inventário / partilha de imóvel',
        'Análise documental geral',
      ],
    },
  ],
};

export const PRIVACY_CONFIG = {
  legalBasis: 'Execução de procedimentos preliminares relacionados a atendimento',
  purpose: 'Contato para análise documental pela Regulariza Real',
  retention: 'Pelo período necessário ao atendimento ou conforme solicitação de exclusão',
  text: 'Em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018), os dados informados na página de contato são utilizados exclusivamente para retorno comercial pela Regulariza Real (Regulariza Real Ltda.). Não compartilhamos seus dados com terceiros.',
};

export const TRACKING = {
  ga4Id: import.meta.env.VITE_GA4_ID || '',
  gtmId: import.meta.env.VITE_GTM_ID || '',
  metaPixelId: import.meta.env.VITE_META_PIXEL_ID || '',
  requireConsent: false,
};

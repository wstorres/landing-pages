/* ============================================================================
   CONFIGURAÇÃO CENTRALIZADA — BLOG IMPLANTE REAL (BLOG FACTORY V2)
   ----------------------------------------------------------------------------
   Tudo que é variável do negócio fica aqui. Conteúdo editorial (artigos,
   autores, categorias) fica em src/content/.
   ========================================================================== */

export const LP_ID = import.meta.env.VITE_LP_ID || 'implantedontia-blog-v2';
export const LEAD_API_URL = import.meta.env.VITE_LEAD_API_URL || '';
export const SITE_URL = import.meta.env.VITE_SITE_URL || '';

export const BRAND_NAME = 'Implante Real';
export const BRAND_LEGAL_NAME = 'Implante Real Ltda.';
export const BRAND_SLOGAN = 'Respeito e Compromisso é o Nosso Maior Patrimônio';
export const BRAND_CITY = 'São Paulo · Brás';
export const LOGO_PATH = ''; // Ex.: '/images/logo.png' — vazio usa logotipo provisório

export const WHATSAPP_NUMBER = '5511999999999';

export const WHATSAPP_MESSAGES = {
  header: 'Olá! Vim pelo site da {marca} e gostaria de agendar uma avaliação.',
  hero: 'Olá! Gostaria de falar com um especialista da {marca}.',
  floating: 'Olá! Tenho dúvidas sobre implantes dentários.',
  contact: 'Olá! Preenchi o contato no site da {marca}.',
  post: (titulo: string) =>
    `Olá! Li o artigo "${titulo}" no Blog da ${BRAND_NAME} e gostaria de tirar uma dúvida.`,
};

export const THEME = {
  dark: '#0F2942',       // Azul marinho clínico
  primary: '#1E3A5F',    // Azul médio elegante
  accent: '#0D9488',     // Teal saúde
  button: '#059669',     // Esmeralda de conversão
  buttonHover: '#047857',
  background: '#F8FAFC', // Médio claro minimalista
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
  youtube: '',
  x: '',
  tiktok: '',
};

export const BLOG_CONFIG = {
  name: 'Blog Implante Real',
  description: 'Conteúdo acolhedor e claro sobre saúde bucal, implantes dentários e reabilitação oral.',
  basePath: '/blog',
  postsPerPage: 6,
  showAuthorBox: true,
  showRelatedPosts: true,
  showShareButtons: true,
  showToc: true,
  informativeNotice:
    'Aviso: Este conteúdo tem caráter exclusivamente informativo e educativo, não substituindo a avaliação presencial com um cirurgião-dentista.',
};

export const HERO_DATA = {
  badge: `${BRAND_NAME} · ${BRAND_CITY}`,
  titleLine1: 'IMPLANTE DENTÁRIO',
  titleLine2: 'com conforto e segurança',
  rotatingPhraseColor: '#6856a5ff', // Cor das frases rotativas (edite aqui)
  rotatingPhraseShadow: '0 2px 6px rgba(5, 23, 41, 0.18)', // Sombra do texto rotativo
  rotatingPhrases: [
    'Perdeu um ou mais dentes e evita sorrir?',
    'A prótese móvel machuca ou sai do lugar?',
    'Sente insegurança ao mastigar alimentos firmes?',
    'Quer entender como funciona o implante dentário?',
    'Busca um atendimento acolhedor no Brás, em São Paulo?',
    'Agende sua avaliação e conheça suas opções.',
  ],
  subtitle:
    'Informações claras e atendimento humanizado em implantes dentários para quem perdeu um ou mais dentes e busca alternativa à prótese móvel.',
  primaryCta: 'Agende sua avaliação',
  secondaryCta: 'Fale com um especialista',
  image: '/images/hero-implante.jpg',
  imageAlt: 'Atendimento clínico odontológico especializado em implantes dentários',
  overlayColor: '#0F2942',
  overlayOpacity: 0.42,
  highlights: [
    'Atendimento humanizado',
    'Planejamento individualizado',
    'Conteúdo educativo revisado',
  ],
};

export const TRUST_ITEMS = [
  'Atendimento sem pressa',
  'Avaliação individualizada',
  'Transparência em cada etapa',
  'Protocolos de biossegurança',
];

export const BENEFITS_DATA = [
  {
    title: 'Mais firmeza ao mastigar',
    description: 'Os implantes oferecem suporte estável para você voltar a se alimentar com conforto.',
  },
  {
    title: 'Alternativa à prótese móvel',
    description: 'Soluções fixas sobre implantes evitam o desconforto de próteses que se movimentam.',
  },
  {
    title: 'Naturalidade ao falar e sorrir',
    description: 'Planejamento estético pensado para harmonizar com o seu rosto.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Avaliação inicial',
    description: 'Conversa acolhedora para entender suas queixas e histórico de saúde.',
  },
  {
    step: '02',
    title: 'Exames e planejamento',
    description: 'Solicitação de exames de imagem para planejar o tratamento com segurança.',
  },
  {
    step: '03',
    title: 'Instalação do implante',
    description: 'Procedimento realizado com anestesia local e foco no seu bem-estar.',
  },
  {
    step: '04',
    title: 'Prótese definitiva',
    description: 'Após a cicatrização óssea, colocação da prótese planejada para o seu caso.',
  },
];

export const CONTACT_INFO = {
  address: 'Av. Paulista, 100 - Bela Vista - São Paulo - SP',
  hours: 'Segunda a Sexta: 09:00h às 17:00h',
  phone: '',
  email: 'contato@implantereal.com.br (Informar)',
  cnpj: '',
  professionalReg: 'CRO-SP (Informar responsável técnico)',
};

export const FORM_CONFIG = {
  version: '2.0',
  title: 'Fale com nossa equipe',
  subtitle: 'Preencha em 30 segundos. Retornamos pelo WhatsApp.',
  submitText: 'Solicitar agendamento',
  requireConsent: true,
  consentText: 'Li e concordo com o aviso de privacidade (LGPD) para retorno desta solicitação.',
  fields: [
    {
      name: 'nome',
      label: 'Nome completo',
      type: 'text' as const,
      required: true,
      placeholder: 'Ex.: Maria Aparecida Silva',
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
      label: 'Serviço de interesse',
      type: 'select' as const,
      required: true,
      placeholder: 'Selecione uma opção',
      enabled: true,
      options: [
        'Implante dentário unitário',
        'Implantes múltiplos',
        'Prótese fixa sobre implantes (Protocolo)',
        'Substituição de prótese móvel',
        'Avaliação inicial',
      ],
    },
  ],
};

export const PRIVACY_CONFIG = {
  legalBasis: 'Execução de procedimentos preliminares relacionados a atendimento odontológico',
  purpose: 'Contato para agendamento de avaliação na Implante Real',
  retention: 'Pelo período necessário ao atendimento ou conforme solicitação de exclusão',
  text: 'Em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018), os dados informados na página de contato são utilizados exclusivamente para agendamento e retorno comercial pela Implante Real (Implante Real Ltda.). Não coletamos dados clínicos pelo formulário e não compartilhamos seus dados com terceiros.',
};

export const TRACKING = {
  ga4Id: import.meta.env.VITE_GA4_ID || '',
  gtmId: import.meta.env.VITE_GTM_ID || '',
  metaPixelId: import.meta.env.VITE_META_PIXEL_ID || '',
  requireConsent: false,
};

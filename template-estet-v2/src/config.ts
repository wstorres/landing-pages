/* ============================================================================
   ARQUIVO DE CONFIGURAÇÃO — ESTETICISTA ESTHER ME (LP FACTORY V3)
   ========================================================================== */

export const LP_ID = import.meta.env.VITE_LP_ID || 'esteticista-esther-me-pirituba';
export const LEAD_API_URL = import.meta.env.VITE_LEAD_API_URL || '';

export const BRAND_NAME = 'Esteticista Esther Me';
export const BRAND_LEGAL_NAME = 'Esteticista Esther Me (Informar Razão Social)';
export const BRAND_SLOGAN = 'Cuidados pessoais para a vida';
export const BRAND_CITY = 'São Paulo · Pirituba';
export const LOGO_PATH = '/img/logo-esther-me.svg';
export const FAVICON_PATH = '/img/logo-esther-me.svg';

export const WHATSAPP_NUMBER = '';

export const whatsapp = {
  messages: {
    header: 'Olá! Gostaria de agendar um atendimento de estética com a {marca}',
    schedule: 'Olá! Gostaria de verificar horários disponíveis com a {marca}',
    floating: 'Olá! Precisa de atendimento em sobrancelhas, cílios, unhas ou limpeza facial?',
    mobileBar: 'Olá! Gostaria de falar com a {marca}',
    formSuccess:
      'Olá! Me chamo {nome}. Enviei uma solicitação no site da {marca} sobre: {situacao}',
  },
};

export const theme = {
  dark: '#3B1F2B',        // Fundo principal escuro (Header, Hero, Footer)
  primary: '#522B3B',     // Superfície escura secundária (TrustBar, Contato)
  accent: '#D4A373',      // Destaque principal (dourado champagne)
  accentText: '#9D5C63',  // Destaque em fundo claro (contraste AA)
  button: '#9D5C63',      // Botão primário (rosé sofisticado)
  buttonHover: '#7D4249', // Hover do botão primário
  text: '#2D1E24',        // Texto principal
  cardBg: '#FFFFFF',      // Fundo dos cards
  lightBg: '#FDF8F5',     // Fundo claro alternado (Quem somos, FAQ)
};

export const headerConfig = {
  showLogoText: true,
  showMenu: true,
  showWhatsAppButton: true,
  whatsAppButtonText: 'Agendar horário',
  menuItems: [
    { label: 'Início', id: 'inicio' },
    { label: 'Quem somos', id: 'quem-somos' },
    { label: 'Como funciona', id: 'como-funciona' },
    { label: 'Dúvidas', id: 'duvidas' },
    { label: 'Contato', id: 'contato' },
  ],
};

export const HERO_IMAGE =
  'https://images.pexels.com/photos/3997379/pexels-photo-3997379.jpeg?auto=compress&cs=tinysrgb&w=2400&h=1350&fit=crop';
export const overlayColor = '#3B1F2B';
export const overlayOpacity = 0.30;
export const heroGradient = {
  enabled: true,
  direction: 'to right',
  from: 'rgba(59, 31, 43, 0.90)',
  via: 'rgba(59, 31, 43, 0.55)',
  to: 'rgba(59, 31, 43, 0.15)',
};

export const HERO_TITLE = {
  line1: 'Beleza e Cuidado ',
  line2: 'Para Você em Pirituba',
};

export const HERO_BADGE = `${BRAND_NAME} · ${BRAND_CITY}`;

export const HERO_ROTATING_STYLE = {
  color: '#FFFFFF',
  fontSize: '1.5rem',
  textShadow: '0 2px 9px rgba(0, 0, 0, 0.85)',
};

export const HERO_ROTATING_PHRASES = [
  'Design e reparação de sobrancelhas com harmonia para o seu rosto',
  'Extensão e cuidados para cílios com naturalidade e leveza',
  'Cuidados e reparação para unhas com acabamento impecável',
  'Limpeza facial profunda para renovar e equilibrar a sua pele',
  'Atendimento personalizado em São Paulo - Pirituba',
];

export const HERO_SUBTITLE =
  'Estética pessoal especializada em sobrancelhas, cílios, unhas e limpeza facial em São Paulo - Pirituba';

export const HERO_TRUST_BADGES = [
  'Atendimento personalizado',
  'Cuidados para sobrancelhas, cílios e unhas',
  'Atuação em São Paulo - Pirituba',
];

export const TRUST_BAR_ITEMS = [
  { icon: 'clock', text: 'Horário agendado' },
  { icon: 'clipboard', text: 'Avaliação personalizada' },
  { icon: 'shield', text: 'Higiene e biossegurança' },
  { icon: 'heart', text: 'Cuidados para a vida' },
];

export interface FormFieldConfig {
  name: string;
  label: string;
  type: 'text' | 'tel' | 'email' | 'select' | 'textarea';
  required: boolean;
  placeholder?: string;
  options?: string[];
  enabled?: boolean;
}

export const formConfig = {
  mode: 'native' as 'native' | 'embed',
  version: '1.0',
  title: 'Agende seu atendimento',
  subtitle: 'Preencha em 30 segundos e retornamos pelo WhatsApp',
  submitText: 'Solicitar horário',
  securityNote: 'Seus dados são tratados com sigilo e conforme a LGPD',
  requireConsent: false,
  consentText: 'Concordo com o tratamento dos meus dados para retorno',
  fields: [
    {
      name: 'nome',
      label: 'Seu nome completo',
      type: 'text',
      required: true,
      placeholder: 'Ex.: Mariana Silva',
      enabled: true,
    },
    {
      name: 'telefone',
      label: 'WhatsApp com DDD',
      type: 'tel',
      required: true,
      placeholder: '(11) 99999-9999',
      enabled: true,
    },
    {
      name: 'email',
      label: 'E-mail (opcional)',
      type: 'email',
      required: false,
      placeholder: 'seuemail@exemplo.com',
      enabled: true,
    },
    {
      name: 'situacao',
      label: 'Serviço de interesse',
      type: 'select',
      required: true,
      placeholder: 'Selecione uma opção',
      enabled: true,
      options: [
        'Design e Reparação de Sobrancelhas',
        'Cílios',
        'Unhas',
        'Limpeza Facial',
      ],
    },
  ] as FormFieldConfig[],
  embed: {
    type: 'iframe' as 'iframe' | 'html',
    iframeUrl: '',
    height: 460,
    html: '',
  },
};

export const formEffects = {
  enabled: true,
  shakeOnLoad: true,
  glowEveryMs: 8000,
};

export const leadDestination = {
  type: 'centralApi' as 'centralApi',
  apiUrl: LEAD_API_URL,
};

export const aboutSection = {
  enabled: true,
  image:
    'https://images.pexels.com/photos/3764013/pexels-photo-3764013.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop',
  imageAlt: 'Atendimento de estética pessoal na Esteticista Esther Me em Pirituba',
  title: 'Quem somos',
  highlightsTitle: 'Nossos Serviços',
  subtitle: 'Cuidados pessoais para a vida com técnica e atenção aos detalhes',
  description:
    'A Esteticista Esther Me atende em São Paulo - Pirituba mulheres que valorizam a estética pessoal, oferecendo reparação e design de sobrancelhas, cuidados com cílios, unhas e limpeza facial em ambiente acolhedor',
  highlights: [
    {
      title: 'Sobrancelhas e Cílios',
      description: 'Design personalizado, reparação de falhas e cuidados para realçar o olhar com naturalidade',
    },
    {
      title: 'Unhas',
      description: 'Reparação, fortalecimento e acabamento cuidadoso para mãos e pés impecáveis',
    },
    {
      title: 'Limpeza Facial',
      description: 'Higienização profunda e cuidados específicos para manter a pele saudável e luminosa',
    },
  ],
};

export const howItWorksSection = {
  enabled: true,
  title: 'Como funciona o atendimento',
  subtitle: 'Etapas simples para cuidar da sua beleza com tranquilidade',
  steps: [
    {
      number: '1',
      icon: 'clipboard',
      title: 'Solicitação de horário',
      description: 'Você informa seu nome, WhatsApp e o serviço desejado pelo formulário ou botão de contato',
    },
    {
      number: '2',
      icon: 'scan',
      title: 'Avaliação individual',
      description: 'Entendemos suas preferências e necessidades para sobrancelhas, cílios, unhas ou pele',
    },
    {
      number: '3',
      icon: 'shield',
      title: 'Procedimento cuidadoso',
      description: 'Atendimento realizado com materiais higienizados, técnica apurada e foco no seu conforto',
    },
    {
      number: '4',
      icon: 'smile',
      title: 'Orientações de cuidado',
      description: 'Recomendações práticas para manter os resultados bonitos por mais tempo',
    },
  ],
};

export const faqSection = {
  enabled: true,
  title: 'Dúvidas frequentes',
  subtitle: 'Esclarecimentos sobre agendamentos e cuidados estéticos',
  items: [
    {
      question: 'Quais serviços estão disponíveis na Esteticista Esther Me?',
      answer:
        'Realizamos design e reparação de sobrancelhas, cuidados para cílios, unhas e limpeza facial personalizada',
    },
    {
      question: 'Como faço para agendar meu horário?',
      answer:
        'Preencha o formulário nesta página ou clique no botão de WhatsApp para consultar os horários disponíveis',
    },
    {
      question: 'Onde fica o atendimento?',
      answer:
        'Atendemos em São Paulo - Pirituba com horário marcado para garantir atenção exclusiva a cada cliente',
    },
  ],
};

export const contactSection = {
  enabled: true,
  title: 'Contato e localização',
  address: 'São Paulo - Pirituba (Informar endereço completo)',
  hours: 'Horário de atendimento (Informar)',
  phone: '(Informar telefone)',
  email: '(Informar e-mail)',
  mapEmbedUrl: '',
};

export const PRIVACY_CONFIG = {
  legalBasis: 'Execução de procedimentos preliminares relacionados ao agendamento de atendimento estético',
  purpose: 'Contato para agendamento e retorno pela Esteticista Esther Me',
  retention: 'Pelo período necessário ao atendimento ou conforme solicitação de exclusão',
};

export const footerConfig = {
  cnpj: '',
  professionalReg: '',
  social: {
    instagram: '',
    facebook: '',
    youtube: '',
    linkedin: '',
  },
  privacyText:
    'Em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018), os dados informados neste formulário são utilizados exclusivamente para contato e agendamento pela Esteticista Esther Me',
};

export const floatingWhatsApp = {
  enabled: true,
  bubbleText: 'Agende seu horário',
};

export const mobileBarConfig = {
  enabled: true,
  text: 'Agendar pelo WhatsApp',
};

export const tracking = {
  enableCookieBanner: true,
  requireConsent: true,
  enableRemarketing: true,
  cookieBannerText: 'Usamos cookies para melhorar sua experiência e medir campanhas',
  cookiesPolicyUrl: '/privacidade',
  ga4Id: import.meta.env.VITE_GA4_ID || '',
  gtmId: import.meta.env.VITE_GTM_ID || '',
  googleAdsId: import.meta.env.VITE_GADS_ID || '',
  googleAdsConversionLabel: import.meta.env.VITE_GADS_CONVERSION_LABEL || '',
  metaPixelId: import.meta.env.VITE_META_PIXEL_ID || '',
};

export const SEO = {
  title: 'Esteticista Esther Me | Sobrancelhas, Cílios, Unhas e Limpeza Facial em Pirituba',
  description:
    'Esteticista em São Paulo - Pirituba especializada em design e reparação de sobrancelhas, cílios, unhas e limpeza facial. Agende seu horário',
  keywords:
    'esteticista pirituba, designer de sobrancelhas pirituba, cilios pirituba, unhas pirituba, limpeza facial pirituba',
  image: HERO_IMAGE,
  canonicalUrl: '',
};

export interface RecomendacaoItem {
  nome: string;
  texto: string;
  nota?: number;
  data?: string;
  origem?: string;
}

export const recomendacoes = {
  enabled: true,
  titulo: 'Recomendações',
  rotulo: 'O que dizem nossas clientes',
  porVista: 3,
  maxItens: 6,
  fonte: 'manual' as 'manual' | 'google',
  itens: [
    {
      nome: '[Nome da cliente 1]',
      texto: '[Cole aqui o depoimento real da cliente 1, com até 5 linhas]',
      nota: 5,
      data: '2026-06',
      origem: 'Manual',
    },
    {
      nome: '[Nome da cliente 2]',
      texto: '[Cole aqui o depoimento real da cliente 2, com até 5 linhas]',
      nota: 5,
      data: '2026-05',
      origem: 'Manual',
    },
    {
      nome: '[Nome da cliente 3]',
      texto: '[Cole aqui o depoimento real da cliente 3, com até 5 linhas]',
      nota: 5,
      data: '2026-04',
      origem: 'Manual',
    },
  ] as RecomendacaoItem[],
};

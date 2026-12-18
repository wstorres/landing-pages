/* ============================================================================
   ARQUIVO DE CONFIGURAÇÃO — ROTA-LOG TRANSPORTES (LP FACTORY V2)
   ========================================================================== */

export const LP_ID = import.meta.env.VITE_LP_ID || 'transporte-blog';
export const LEAD_API_URL = import.meta.env.VITE_LEAD_API_URL || '';

export const BRAND_NAME = 'Rota-Log Transportes';
export const BRAND_LEGAL_NAME = 'Rota-Log Transporte e Serviço Ltda';
export const BRAND_SLOGAN = 'Respeito e Compromisso é o Nosso Maior Patrimônio';
export const BRAND_CITY = 'São Paulo · Zona Oeste';
export const LOGO_PATH = '/img/rota-log/logo-png.png';
export const FAVICON_PATH = '/favicon.png';

export const WHATSAPP_NUMBER = '55992611609';

export const whatsapp = {
  messages: {
    header: 'Olá! Vim pelo site da {marca} e gostaria de solicitar uma cotação de coleta/entrega.',
    schedule: 'Olá! Gostaria de agendar uma coleta com a {marca}.',
    floating: 'Olá! Precisa de transporte de volumes ou mercadorias em São Paulo?',
    mobileBar: 'Olá! Gostaria de falar com a {marca}.',
    formSuccess:
      'Olá! Me chamo {nome}. Enviei uma solicitação no site da {marca} para: {situacao}.',
  },
};

export const theme = {
  dark: '#0F172A',
  primary: '#1E293B',
  accent: '#D97706',
  button: '#059669',
  buttonHover: '#047857',
  text: '#1E293B',
  cardBg: '#FFFFFF',
};

export const headerConfig = {
  showLogoText: true,
  showMenu: true,
  showWhatsAppButton: true,
  whatsAppButtonText: 'Agendar pelo WhatsApp',
  menuItems: [
    { label: 'Início', id: 'inicio' },
    { label: 'Quem somos', id: 'quem-somos' },
    { label: 'Como funciona', id: 'como-funciona' },
    { label: 'Dúvidas', id: 'duvidas' },
    { label: 'Contato', id: 'contato' },
  ],
};

export const HERO_IMAGE =
  'https://images.pexels.com/photos/4391470/pexels-photo-4391470.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1067&fit=crop';
export const overlayColor = '#0F172A';
export const overlayOpacity = 0.65;

export const HERO_TITLE = {
  line1: 'Precisa de Fretes?',
  line2: 'de Pequenos Volumes'',
 
};

export const HERO_BADGE = `${BRAND_NAME} · ${BRAND_CITY}`;

export const HERO_ROTATING_STYLE = {
  color: '#FDE68A',
  fontSize: '1.9rem',
  textShadow: '0 2px 6px rgba(0, 0, 0, 0.45)',
};

export const HERO_ROTATING_PHRASES = [
  'Precisa coletar e entregar volumes hoje na Zona Oeste de SP?',
  'Sua empresa busca transporte ágil em veículos de pequeno porte?',
  'Quer enviar mercadorias com pontualidade e cuidado no manuseio?',
  'Precisa de entregas dedicadas para e-commerce, lojas ou escritórios?',
  'Atendemos pessoas físicas e empresas em São Paulo.',
  'Solicite sua cotação agora pelo formulário ou WhatsApp!',
];

export const HERO_SUBTITLE =
  'Coleta e entrega de volumes e mercadorias em veículos de pequeno porte para pessoas físicas e empresas na Zona Oeste de São Paulo e região.';

export const HERO_TRUST_BADGES = [
  'Veículos de pequeno porte ágeis no trânsito',
  'Atendimento para pessoas físicas e empresas',
  'Coleta e entrega programada',
  'Responsabilidade e Segurança',
];

export const TRUST_BAR_ITEMS = [
  { icon: 'clock', text: 'Pontualidade na coleta' },
  { icon: 'clipboard', text: 'Cotação rápida' },
  { icon: 'shield', text: 'Cuidado com a carga' },
  { icon: 'heart', text: 'Compromisso com o cliente' },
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
  version: '2.0',
  title: 'Solicite sua cotação',
  subtitle: 'Preencha em 30 segundos. Retornamos pelo WhatsApp.',
  submitText: 'Solicitar cotação pelo WhatsApp',
  securityNote: 'Seus dados estão protegidos conforme a LGPD.',
  requireConsent: false,
  consentText: 'Concordo com o tratamento dos meus dados para cotação.',
  fields: [
    {
      name: 'nome',
      label: 'Seu nome completo',
      type: 'text',
      required: true,
      placeholder: 'Ex.: João Paulo Ferreira',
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
      label: 'Qual serviço você precisa?',
      type: 'select',
      required: true,
      placeholder: 'Selecione uma opção',
      enabled: true,
      options: [
        'Coleta e entrega avulsa (Zona Oeste / SP)',
        'Entregas recorrentes para empresa / e-commerce',
        'Transporte de volumes em veículo utilitário',
        'Frete rápido pessoa física',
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
  type: 'whatsapp' as 'whatsapp' | 'centralApi', // troque só aqui
  apiUrl: LEAD_API_URL,
};


export const aboutSection = {
  enabled: true,
  title: 'Quem somos',
  subtitle: 'Respeito, pontualidade e cuidado com cada volume transportado.',
  description:
    'A Transportadora (Rota-Log Transportes) atua na coleta e entrega de volumes e mercadorias em veículos de pequeno porte na Zona Oeste de São Paulo e região, atendendo pessoas físicas e empresas com foco em agilidade urbana.',
  highlights: [
    {
      title: 'Frota Ágil',
      description: 'Veículos de pequeno porte ideais para acessos urbanos e entregas rápidas.',
    },
    {
      title: 'Pessoa Física e Jurídica',
      description: 'Atendemos desde envios pontuais até rotas recorrentes para empresas.',
    },
    {
      title: 'Compromisso no Prazo',
      description: 'Comunicação clara sobre horários de coleta e entrega.',
    },
  ],
};

export const howItWorksSection = {
  enabled: true,
  title: 'Como funciona o transporte',
  subtitle: 'Processo simples e direto para agilizar suas entregas.',
  steps: [
    {
      number: '1',
      icon: 'clipboard',
      title: 'Solicitação',
      description: 'Você informa origem, destino e características do volume.',
    },
    {
      number: '2',
      icon: 'scan',
      title: 'Cotação clara',
      description: 'Passamos o valor e a janela de horário pelo WhatsApp.',
    },
    {
      number: '3',
      icon: 'shield',
      title: 'Coleta segura',
      description: 'Retiramos a mercadoria no endereço combinado com cuidado no manuseio.',
    },
    {
      number: '4',
      icon: 'smile',
      title: 'Entrega confirmada',
      description: 'Entregamos no destino final dentro do combinado.',
    },
  ],
};

export const faqSection = {
  enabled: true,
  title: 'Dúvidas frequentes',
  subtitle: 'Informações sobre coletas, entregas e tipos de volumes atendidos.',
  items: [
    {
      question: 'Quais regiões vocês atendem?',
      answer:
        'Atuamos com foco na Zona Oeste de São Paulo/SP e regiões centrais, com possibilidade de atendimento em outras áreas da capital mediante consulta.',
    },
    {
      question: 'Que tipo de carga vocês transportam?',
      answer:
        'Volumes, caixas, encomendas e mercadorias compatíveis com veículos de pequeno porte (utilitários) até 500 kg por frete.',
    },
    {
      question: 'Atendem empresas com entregas recorrentes?',
      answer:
        'Sim. Atendemos tanto pessoas físicas para envios avulsos quanto empresas com demanda diária ou semanal.',
    },
    {
      question: 'Como solicitar uma cotação?',
      answer:
        'Pelo formulário desta página ou diretamente pelo WhatsApp informando os endereços de coleta e entrega.',
    },
  ],
};

export const contactSection = {
  enabled: true,
  title: 'Contato e atendimento',
  address: 'Rua João da Nova, 115 - Freg Ó - São Paulo - SP',
  hours: 'Segunda a Sexta: 08:00h às 18:00h',
  phone: '(11) 99261-1609',
  email: 'rotalog-transportes@gmail.com',
  mapEmbedUrl: '',
};

export const PRIVACY_CONFIG = {
  legalBasis: 'Execução de procedimentos preliminares relacionados a contrato de transporte',
  purpose: 'Contato comercial e elaboração de cotação pela Rota-Log Transportes',
  retention: 'Pelo período necessário ao atendimento ou conforme solicitação de exclusão',
};

export const footerConfig = {
  cnpj: '',
  professionalReg: '',
  social: {
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
    youtube: 'http://www.youtube.com',
    linkedin: 'https://br.linkedin.com/',
    Linketree: 'https://linktr.ee/',
  },
  privacyText:
    'Em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018), os dados informados neste formulário são utilizados exclusivamente para contato comercial e cotação pela Transportadora (Rota-Log Transportes).',
};

export const floatingWhatsApp = {
  enabled: true,
  bubbleText: 'Fale com a gente',
};

export const mobileBarConfig = {
  enabled: true,
  text: 'Solicitar cotação',
};

export const tracking = {
  ga4Id: import.meta.env.VITE_GA4_ID || '',
  gtmId: import.meta.env.VITE_GTM_ID || '',
  metaPixelId: import.meta.env.VITE_META_PIXEL_ID || '',
  requireConsent: false,
};

export const SEO = {
  title: `${BRAND_NAME} — Coleta e Entrega de Volumes em São Paulo`,
  description:
    'Coleta e entrega de volumes e mercadorias em veículos de pequeno porte na Zona Oeste de São Paulo/SP.',
  image: HERO_IMAGE,
  canonicalUrl: '',
};

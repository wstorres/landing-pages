/* ============================================================================
   ARQUIVO DE CONFIGURAÇÃO — RGA INFORMÁTICA (LP FACTORY V2)
   ========================================================================== */

export const LP_ID = import.meta.env.VITE_LP_ID || 'rag-informatica-blog';
export const LEAD_API_URL = import.meta.env.VITE_LEAD_API_URL || '';

export const BRAND_NAME = 'RGA Informática';
export const BRAND_LEGAL_NAME = 'RGA Informática Ltda.';
export const BRAND_SLOGAN = 'Respeito e Compromisso é o Nosso Maior Patrimônio';
export const BRAND_CITY = 'São Paulo · Pirituba';
export const LOGO_PATH = '';
export const FAVICON_PATH = '/favicon.png';

export const WHATSAPP_NUMBER = '5511999999999';

export const whatsapp = {
  messages: {
    header: 'Olá! Vim pelo site da {marca} e gostaria de solicitar um orçamento técnico.',
    schedule: 'Olá! Gostaria de agendar um atendimento técnico com a {marca}.',
    floating: 'Olá! Precisa de manutenção em computador ou notebook em Pirituba?',
    mobileBar: 'Olá! Gostaria de falar com a {marca}.',
    formSuccess:
      'Olá! Me chamo {nome}. Enviei uma solicitação no site da {marca} sobre: {situacao}.',
  },
};

export const theme = {
  dark: '#0B1120',
  primary: '#1E293B',
  accent: '#06B6D4',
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
  'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1067&fit=crop';
export const overlayColor = '#0B1120';
export const overlayOpacity = 0.70;

export const HERO_TITLE = {
  line1: 'Manutenção e suporte',
  line2: 'em informática',
};

export const HERO_BADGE = `${BRAND_NAME} · ${BRAND_CITY}`;

export const HERO_ROTATING_STYLE = {
  color: '#67E8F9',
  fontSize: '1.9rem',
  textShadow: '0 2px 6px rgba(0, 0, 0, 0.45)',
};

export const HERO_ROTATING_PHRASES = [
  'Seu notebook ou computador está lento, travando ou não liga?',
  'Precisa instalar SSD, memória RAM ou trocar algum componente?',
  'Quer formatar e configurar seu sistema com backup seguro?',
  'Sua empresa precisa de manutenção e configuração de equipamentos?',
  'Atendimento técnico em Pirituba e região de São Paulo.',
  'Solicite seu orçamento agora pelo formulário ou WhatsApp!',
];

export const HERO_SUBTITLE =
  'Manutenção e configuração de computadores e notebooks, instalação de dispositivos de hardware e software para pessoas físicas e empresas em Pirituba.';

export const HERO_TRUST_BADGES = [
  'Diagnóstico técnico claro',
  'Atendimento para pessoas físicas e empresas',
  'Orçamento antes da execução',
];

export const TRUST_BAR_ITEMS = [
  { icon: 'clock', text: 'Atendimento ágil' },
  { icon: 'clipboard', text: 'Diagnóstico preciso' },
  { icon: 'shield', text: 'Cuidado com seus dados' },
  { icon: 'heart', text: 'Compromisso e respeito' },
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
  title: 'Solicite seu orçamento',
  subtitle: 'Preencha em 30 segundos. Retornamos pelo WhatsApp.',
  submitText: 'Solicitar orçamento pelo WhatsApp',
  securityNote: 'Seus dados estão protegidos conforme a LGPD.',
  requireConsent: false,
  consentText: 'Concordo com o tratamento dos meus dados para orçamento.',
  fields: [
    {
      name: 'nome',
      label: 'Seu nome completo',
      type: 'text',
      required: true,
      placeholder: 'Ex.: Rafael Almeida',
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
        'Manutenção de notebook / computador',
        'Formatação, backup e configuração de software',
        'Upgrade de hardware (SSD, memória, fonte)',
        'Limpeza preventiva e troca de pasta térmica',
        'Suporte para empresa / escritório',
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
  title: 'Quem somos',
  subtitle: 'Suporte técnico transparente para pessoas físicas e empresas.',
  description:
    'A RGA Informática (RGA Informática Ltda.) atua em Pirituba, São Paulo, oferecendo manutenção de notebooks e computadores, instalação de dispositivos de hardware e configuração de softwares com foco em confiabilidade e respeito ao cliente.',
  highlights: [
    {
      title: 'Hardware e Software',
      description: 'Instalação de peças, upgrades de desempenho e configuração de sistemas.',
    },
    {
      title: 'Pessoa Física e Jurídica',
      description: 'Atendimento tanto para uso doméstico quanto para estações de trabalho.',
    },
    {
      title: 'Transparência Total',
      description: 'Explicamos o problema identificado e passamos o orçamento antes do serviço.',
    },
  ],
};

export const howItWorksSection = {
  enabled: true,
  title: 'Como funciona o atendimento',
  subtitle: 'Etapas claras do diagnóstico à entrega do equipamento.',
  steps: [
    {
      number: '1',
      icon: 'clipboard',
      title: 'Contato inicial',
      description: 'Você descreve o problema do computador ou notebook pelo formulário ou WhatsApp.',
    },
    {
      number: '2',
      icon: 'scan',
      title: 'Diagnóstico técnico',
      description: 'Avaliamos o equipamento e identificamos a causa da lentidão ou falha.',
    },
    {
      number: '3',
      icon: 'shield',
      title: 'Execução segura',
      description: 'Realizamos o reparo, upgrade ou configuração após sua aprovação.',
    },
    {
      number: '4',
      icon: 'smile',
      title: 'Testes e entrega',
      description: 'Testamos o funcionamento completo antes de entregar o equipamento.',
    },
  ],
};

export const faqSection = {
  enabled: true,
  title: 'Dúvidas frequentes',
  subtitle: 'Principais perguntas sobre manutenção de computadores e notebooks.',
  items: [
    {
      question: 'Vocês fazem upgrade de SSD e memória RAM para deixar o notebook mais rápido?',
      answer:
        'Sim. Avaliamos a compatibilidade do seu equipamento e indicamos o upgrade ideal de SSD e memória RAM.',
    },
    {
      question: 'É possível formatar sem perder meus arquivos importantes?',
      answer:
        'Sim. Sempre alinhamos previamente o backup dos seus documentos antes de qualquer formatação.',
    },
    {
      question: 'Atendem empresas na região de Pirituba?',
      answer:
        'Sim. Atendemos tanto pessoas físicas quanto empresas com manutenção e configuração de equipamentos.',
    },
    {
      question: 'Como funciona o orçamento?',
      answer:
        'Após entender o problema ou avaliar o equipamento, informamos o valor de forma clara antes de executar o serviço.',
    },
  ],
};

export const contactSection = {
  enabled: true,
  title: 'Contato e localização',
  address: 'Rua Pirituba, 100 - Vila Guedes - São Paulo - SP',
  hours: 'Segunda a Sexta: 09:00h às 17:00h',
  phone: '(11) 99999-9999 (Informar)',
  email: 'contato@rgainformatica.com.br (Informar)',
  mapEmbedUrl: '',
};

export const PRIVACY_CONFIG = {
  legalBasis: 'Execução de procedimentos preliminares relacionados a serviço técnico',
  purpose: 'Contato comercial e elaboração de orçamento pela RGA Informática',
  retention: 'Pelo período necessário ao atendimento ou conforme solicitação de exclusão',
};

export const footerConfig = {
  cnpj: '',
  professionalReg: '',
  social: {
    instagram: 'https://instagram.com/informatica-real/',
    facebook: 'https://facebook.com/informatica-real/',
    youtube: '',
    linkedin: 'https://linkedin.com/in/informatica-real/',
  },
  privacyText:
    'Em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018), os dados informados neste formulário são utilizados exclusivamente para contato comercial e orçamento pela RGA Informática (RGA Informática Ltda.).',
};

export const floatingWhatsApp = {
  enabled: true,
  bubbleText: 'Fale com a gente',
};

export const mobileBarConfig = {
  enabled: true,
  text: 'Solicitar orçamento',
};

export const tracking = {
  enableCookieBanner: true,     // Liga/desliga o banner discreto de cookies
  requireConsent: true,         // Só carrega Pixel/Ads/GA4 após o visitante aceitar
  enableRemarketing: true,      // Ativa tags de remarketing (Meta Pixel e Google Ads)
  cookieBannerText: 'Usamos cookies para melhorar a experiência do usuário, respeitando a politica de privacidade.',
  cookiesPolicyUrl: '/privacidade', // Link da Política de Cookies
  ga4Id: import.meta.env.VITE_GA4_ID || '',
  gtmId: import.meta.env.VITE_GTM_ID || '',
  googleAdsId: '',              // Ex.: 'AW-123456789' (Google Ads Conversion/Remarketing)
  // ATENÇÃO: ID FICTÍCIO apenas para teste do banner de cookies — substitua pelo ID real do Meta Pixel antes de publicar!
  metaPixelId: import.meta.env.VITE_META_PIXEL_ID || '000000000000000',
};

export const SEO = {
  title: `${BRAND_NAME} — Manutenção de Computadores e Notebooks`,
  description:
    'Manutenção e configuração de computadores e notebooks, hardware e software em Pirituba / São Paulo - SP.',
  keywords:
    'manutenção de notebook pirituba, conserto de computador são paulo, formatação, upgrade ssd, RGA Informática',
  image: HERO_IMAGE,
  canonicalUrl: '',
};

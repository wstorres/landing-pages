/* ============================================================================
   ARQUIVO DE CONFIGURAÇÃO — CONTABILIT ESCRITÓRIO DE CONTABILIDADE
   ========================================================================== */

export const LP_ID = import.meta.env.VITE_LP_ID || 'contabilit-contabilidade';
export const LEAD_API_URL = import.meta.env.VITE_LEAD_API_URL || '';

export const BRAND_NAME = 'Contabilit Escritório de Contabilidade';
export const BRAND_LEGAL_NAME = 'Contabilit Escritório de Contabilidade';
export const BRAND_SLOGAN = 'Responsabilidade e Respeito São Nosso Maior Patrimônio';
export const BRAND_CITY = 'São Paulo · Capital';
export const LOGO_PATH = '/img/logo-contabilit.svg';
export const FAVICON_PATH = '/favicon.png';
export const DEMO_BANNER_ENABLED = true;

export const WHATSAPP_NUMBER = '5511999999999';

export const whatsapp = {
  messages: {
    header: 'Olá! Gostaria de solicitar um atendimento contábil com a {marca}',
    schedule: 'Olá! Gostaria de agendar uma conversa com a {marca}',
    floating: 'Olá! Precisa de apoio contábil, abertura de empresa ou apuração de impostos?',
    mobileBar: 'Olá! Gostaria de falar com um contador da {marca}',
    formSuccess:
      'Olá! Me chamo {nome} e enviei uma solicitação no site da {marca} sobre: {situacao}',
  },
};



// --- Parametros de Configuração do Tema (em ThemeName selecionao tema escolhido) ---

import { themes, type ThemeName } from '@/theme';

// ... resto do arquivo ...

// Nome do tema = o que vem depois de "theme-" no nome do arquivo (ex.: theme-liberty.ts = 'liberty')
export const ACTIVE_THEME: ThemeName = 'moderno'

if (!themes[ACTIVE_THEME]) {
  console.warn(`Tema "${ACTIVE_THEME}" não encontrado. Usando "institucional".`);
}
export const theme = themes[ACTIVE_THEME] ?? themes.institucional;


// ---------------------------------------------------------------------------------------------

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
  'https://images.pexels.com/photos/6863183/pexels-photo-6863183.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1067&fit=crop';
export const HERO_BG_IMAGE = ''; // Caminho ou URL da imagem de fundo do hero (opcional)
export const overlayColor = '#0B192C';
export const overlayOpacity = 0.78;

export const HERO_TITLE = {
  line1: 'Escritório de Contabilidade',
  line2: 'em São Paulo',
};

export const HERO_BADGE = `${BRAND_NAME} · ${BRAND_CITY}`;

export const HERO_ROTATING_STYLE = {
  color: '#FDE68A',
  fontSize: '1.125rem',
  textShadow: '0 2px 6px rgba(0, 0, 0, 0.55)',
};

export const HERO_ROTATING_PHRASES = [
  'Precisa abrir ou encerrar sua empresa sem burocracia?',
  'Quer reduzir a carga tributária de forma legal e segura?',
  'Atendimento para médicos, dentistas, engenheiros e profissionais de TI',
  'Apuração de impostos, pró-labore, CNDs, Balanço Patrimonial e DRE',
  'Regularize sua atuação como autônomo ou profissional liberal',
];

export const HERO_SUBTITLE =
  'Soluções contábeis completas para profissionais liberais, autônomos e empresas de pequeno e médio porte em São Paulo';

export const HERO_TRUST_BADGES = [
  'Atendimento personalizado e transparente',
  'Regularização fiscal e redução legal de IR',
  'Atuação em São Paulo - Capital',
  'Atendimento presencial e online',
];

export const TRUST_BAR_ITEMS = [
  { icon: 'clock', text: 'Atendimento ágil e claro' },
  { icon: 'clipboard', text: 'Análise fiscal personalizada' },
  { icon: 'shield', text: 'Segurança e conformidade' },
  { icon: 'heart', text: 'Responsabilidade e respeito' },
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
  title: 'Solicite uma análise contábil',
  subtitle: 'Preencha em 30 segundos. Retornamos pelo WhatsApp',
  submitText: 'Solicitar atendimento pelo WhatsApp',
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
      label: 'Serviço contábil de interesse',
      type: 'select',
      required: true,
      placeholder: 'Selecione uma opção',
      enabled: true,
      options: [
        'Abertura ou Encerramento de Empresa',
        'Apuração de Impostos Mensais e Pró-labore',
        'Recuperação de Tributos e Redução de Alíquota de IR',
        'Balanço Patrimonial, DRE e Certidões Negativas (CNDs)',
        'Contabilidade para Profissionais Liberais / Autônomos',
        'Tenho Dúvidas, Preciso de Orientação',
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
  enabled: false,
  shakeOnLoad: true,
  glowEveryMs: 8000,
};

export const leadDestination = {
  type: 'centralApi' as 'centralApi',
  apiUrl: LEAD_API_URL,
};

export const aboutSection = {
  enabled: true,
  eyebrow: 'Quem vai cuidar da sua contabilidade',
  teamBadge: 'Nossa equipe',
  image:
    'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop',
  imageAlt: 'Equipe responsável pela assessoria contábil em São Paulo',
  title: BRAND_NAME,
  highlightsTitle: 'Nossos Serviços',
  subtitle: 'Responsabilidade e respeito são nosso maior patrimônio',
  description:
    'Atuamos lado a lado com profissionais liberais, autônomos e empresas de pequeno e médio porte em São Paulo, oferecendo contabilidade clara, regularização fiscal e planejamento tributário seguro',
  bullets: [
    'Atendimento dedicado para médicos, dentistas, engenheiros e profissionais de TI',
    'Regularização de autônomos com redução legal de alíquota de IR',
    'Emissão de Balanço Patrimonial, DRE e Certidões Negativas (CNDs)',
    'Acompanhamento próximo na abertura, rotina fiscal e encerramento de empresas',
  ],
  stats: [
    { value: 'SP', label: 'Atuação na Capital' },
    { value: 'PJ/PF', label: 'Empresas e Autônomos' },
    { value: '100%', label: 'Foco em conformidade' },
  ],
  highlights: [
    {
      title: 'Abertura e Gestão Empresarial',
      description: 'Abertura e encerramento de empresas, apuração de impostos mensais e cálculo de pró-labore',
    },
    {
      title: 'Planejamento e Recuperação Tributária',
      description: 'Recuperação de tributos e enquadramento adequado para reduzir a alíquota de IR legalmente',
    },
    {
      title: 'Demonstrações e Regularidade',
      description: 'Elaboração de Balanço Patrimonial, DRE e emissão de Certidões Negativas (CNDs)',
    },
  ],
};

export const specialtiesSection = {
  enabled: true,
  title: 'Nossos Serviços Contábeis',
  items: [
    {
      title: 'Abertura e Encerramento de Empresa',
      description: 'Condução completa dos registros societários e fiscais para iniciar ou encerrar atividades com segurança',
    },
    {
      title: 'Impostos, Pró-labore e Recuperação',
      description: 'Apuração mensal de tributos, gestão de pró-labore e análise para recuperação tributária',
    },
    {
      title: 'Balanço Patrimonial, DRE e CNDs',
      description: 'Demonstrações contábeis organizadas e emissão de Certidões Negativas para manter sua empresa regular',
    },
  ],
};

export const finalCtaSection = {
  enabled: true,
  title: 'Precisa organizar sua contabilidade ou abrir sua empresa?',
  subtitle:
    'Conte sua necessidade. Nossa equipe analisa seu cenário fiscal e orienta os próximos passos com clareza',
  primaryButtonText: 'Quero falar com um contador',
  whatsappButtonText: 'Falar no WhatsApp',
};

export const howItWorksSection = {
  enabled: true,
  title: 'Como funciona o atendimento',
  subtitle: 'Etapas organizadas para regularizar sua empresa ou atuação profissional sem complicação',
  steps: [
    {
      number: '1',
      icon: 'clipboard',
      title: 'Diagnóstico inicial',
      description: 'Entendemos seu momento atual pelo formulário ou WhatsApp',
    },
    {
      number: '2',
      icon: 'scan',
      title: 'Análise fiscal',
      description: 'Avaliamos seu regime tributário, obrigações e oportunidades de economia legal',
    },
    {
      number: '3',
      icon: 'shield',
      title: 'Plano contábil',
      description: 'Apresentamos as soluções ideais para abertura, regularização ou gestão mensal',
    },
    {
      number: '4',
      icon: 'smile',
      title: 'Acompanhamento contínuo',
      description: 'Cuidamos das apurações, CNDs, Balanço e DRE para você focar no seu trabalho',
    },
  ],
};

export const faqSection = {
  enabled: true,
  title: 'Dúvidas frequentes',
  subtitle: 'Esclarecimentos gerais sobre nossos serviços contábeis',
  items: [
    {
      question: 'Vocês atendem profissionais liberais e autônomos?',
      answer:
        'Sim. Atendemos médicos, dentistas, engenheiros, prestadores de TI e outros profissionais liberais, auxiliando na formalização e na redução legal da alíquota de IR',
    },
    {
      question: 'Quais serviços estão incluídos para pequenas e médias empresas?',
      answer:
        'Realizamos abertura e encerramento de empresa, apuração de impostos mensais, pró-labore, recuperação de tributos, Certidões Negativas (CNDs), Balanço Patrimonial e DRE',
    },
    {
      question: 'O atendimento pode ser feito de forma digital?',
      answer:
        'Sim. Atendemos em São Paulo - Capital com processos digitais ágeis para envio de documentos e acompanhamento mensal',
    },
  ],
};

export const contactSection = {
  enabled: true,
  title: 'Contato e localização',
  address: 'São Paulo - Capital (Informar endereço)',
  hours: 'Segunda a Sexta: 09:00h às 17:00h (Informar)',
  phone: '(11) 99999-9999 (Informar)',
  email: 'contato@contabilit.com.br (Informar)',
  mapEmbedUrl: '',
};

export const PRIVACY_CONFIG = {
  legalBasis: 'Execução de procedimentos preliminares relacionados a atendimento contábil',
  purpose: 'Contato e triagem inicial pela Contabilit Escritório de Contabilidade',
  retention: 'Pelo período necessário ao atendimento ou conforme solicitação de exclusão',
};

export const footerConfig = {
  cnpj: '',
  professionalReg: 'CRC/SP (Informar quando aplicável)',
  social: {
    instagram: '',
    facebook: '',
    youtube: '',
    linkedin: '',
  },
  privacyText:
    'Em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018), os dados informados neste formulário são utilizados exclusivamente para contato e triagem inicial pela Contabilit Escritório de Contabilidade',
};

export const floatingWhatsApp = {
  enabled: true,
  bubbleText: 'Fale com a gente',
};

export const mobileBarConfig = {
  enabled: true,
  text: 'Falar com contador',
};

export const tracking = {
  enableCookieBanner: true,
  requireConsent: true,
  enableRemarketing: true,
  cookieBannerText: 'Usamos cookies para melhorar sua experiência, respeitando ',
  cookiesPolicyUrl: '/privacidade',
  ga4Id: import.meta.env.VITE_GA4_ID || '',
  gtmId: import.meta.env.VITE_GTM_ID || '',
  googleAdsId: import.meta.env.VITE_GADS_ID || '',
  googleAdsConversionLabel: import.meta.env.VITE_GADS_CONVERSION_LABEL || '',
  metaPixelId: import.meta.env.VITE_META_PIXEL_ID || '',
};

export const SEO = {
  title: 'Contabilit | Escritório de Contabilidade em São Paulo',
  description:
    'Contabilidade para profissionais liberais, autônomos e empresas de pequeno e médio porte em São Paulo. Abertura de empresa, apuração de impostos e Balanço Patrimonial',
  keywords:
    'escritório de contabilidade são paulo, abertura de empresa são paulo, contabilidade para profissionais liberais, apuração de impostos, balanço patrimonial, DRE',
  image: HERO_IMAGE,
  // Preencha com o domínio definitivo (ex.: https://www.contabilit.com.br/) quando publicar
  canonicalUrl: 'https://contabilit.com.br/',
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
  rotulo: 'O que dizem nossos clientes',
  porVista: 3,
  maxItens: 6,
  fonte: 'manual' as 'manual' | 'google',
  itens: [
    {
      nome: '[Nome do cliente 1]',
      texto: '[Cole aqui o depoimento real do cliente 1, com até 5 linhas.]',
      nota: 5,
      data: '2026-06',
      origem: 'Manual',
    },
    {
      nome: '[Nome do cliente 2]',
      texto: '[Cole aqui o depoimento real do cliente 2, com até 5 linhas.]',
      nota: 5,
      data: '2026-05',
      origem: 'Manual',
    },
    {
      nome: '[Nome do cliente 3]',
      texto: '[Cole aqui o depoimento real do cliente 3, com até 5 linhas.]',
      nota: 5,
      data: '2026-04',
      origem: 'Manual',
    },
    {
      nome: '[Nome do cliente 4]',
      texto: '[Cole aqui o depoimento real do cliente 4, com até 5 linhas.]',
      nota: 5,
      data: '2026-03',
      origem: 'Manual',
    },
    {
      nome: '[Nome do cliente 5]',
      texto: '[Cole aqui o depoimento real do cliente 5, com até 5 linhas.]',
      nota: 5,
      data: '2026-02',
      origem: 'Manual',
    },
    {
      nome: '[Nome do cliente 6]',
      texto: '[Cole aqui o depoimento real do cliente 6, com até 5 linhas.]',
      nota: 5,
      data: '2026-01',
      origem: 'Manual',
    },

    
  ] as RecomendacaoItem[],

  
};

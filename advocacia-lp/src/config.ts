/* ============================================================================
   ARQUIVO DE CONFIGURAÇÃO — LP ADVOCACIA (LP FACTORY V3)
   Edite apenas este arquivo para personalizar marca, contatos, cores, textos,
   formulário, SEO e rastreamento. Nunca coloque segredos ou tokens privados aqui.
   ========================================================================== */

export const LP_ID = import.meta.env.VITE_LP_ID || 'advocacia-lp-v3';
export const LEAD_API_URL = import.meta.env.VITE_LEAD_API_URL || '';

export const BRAND_NAME = '[NOME DO ESCRITÓRIO]';
export const BRAND_LEGAL_NAME = '[RAZÃO SOCIAL DO ESCRITÓRIO]';
export const BRAND_SLOGAN = 'ADVOCACIA';
export const BRAND_CITY = '[CIDADE/UF]';
export const LOGO_PATH = '';
export const FAVICON_PATH = '/favicon.png';

// Informe apenas DDI + DDD + número, sem espaços ou símbolos. Ex.: '5511999999999'
export const WHATSAPP_NUMBER = '';

export const whatsapp = {
  messages: {
    header: 'Olá! Gostaria de agendar uma conversa com {marca}.',
    schedule: 'Olá! Gostaria de agendar uma orientação inicial com {marca}.',
    floating: 'Olá! Precisa de orientação jurídica?',
    mobileBar: 'Olá! Gostaria de falar com o advogado de {marca}.',
    formSuccess:
      'Olá! Me chamo {nome}. Enviei uma solicitação pelo site de {marca} sobre: {situacao}.',
  },
};

// Paleta inspirada na proposta visual (Landing Advocacia — proposta visual.pdf)
export const theme = {
  dark: '#0B1628',      // Azul-marinho profundo (Header, Hero, Contato, Rodapé)
  primary: '#11223D',   // Azul-marinho secundário (cards/molduras no escuro)
  accent: '#C5A059',    // Dourado/ocre clássico (CTAs, destaques, numeração)
  button: '#C5A059',    // Botão primário dourado
  buttonHover: '#B58E45',
  text: '#1E293B',
  cardBg: '#FFFFFF',
  lightBg: '#F5F1E8',   // Creme claro (Áreas de atuação)
  warmBg: '#EAE4D7',    // Bege suave (Sobre o escritório)
};

export const headerConfig = {
  showLogoText: true,
  showMenu: true,
  showWhatsAppButton: true,
  whatsAppButtonText: 'Falar no WhatsApp',
  menuItems: [
    { label: 'Áreas', id: 'areas' },
    { label: 'Sobre', id: 'sobre' },
    { label: 'Contato', id: 'contato' },
  ],
};

export const HERO_IMAGE =
  'https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=900&h=1100&fit=crop';
export const overlayColor = '#0B1628';
export const overlayOpacity = 0.6;

export const HERO_BADGE = `ADVOCACIA · [ÁREA DE ATUAÇÃO] · ${BRAND_CITY}`;

export const HERO_TITLE = {
  line1: 'Defesa séria dos seus',
  line2: 'direitos, com clareza em cada etapa.',
};

export const HERO_ROTATING_STYLE = {
  color: '#E5D3B3',
  fontSize: '1.05rem',
  textShadow: '0 1px 4px rgba(0, 0, 0, 0.35)',
};

export const HERO_ROTATING_PHRASES = [
  'Atendimento direto com o advogado responsável.',
  'Linguagem simples e orientação objetiva sobre prazos e riscos.',
  'Acompanhamento transparente do início ao fim do seu caso.',
];

export const HERO_SUBTITLE =
  'Atendimento direto com o advogado, linguagem simples e acompanhamento do início ao fim do seu caso.';

export const HERO_TRUST_BADGES = ['OAB/[UF] [NÚMERO]'];

export const TRUST_BAR_ITEMS = [
  { icon: 'clock', text: 'Retorno rápido pelo WhatsApp' },
  { icon: 'clipboard', text: 'Conversa franca sobre riscos e prazos' },
  { icon: 'shield', text: 'Ética e sigilo profissional' },
  { icon: 'heart', text: 'Você acompanha cada passo' },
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
  version: '3.0',
  title: 'Conte seu caso',
  subtitle: 'Preencha em 30 segundos. Retornamos pelo WhatsApp.',
  submitText: 'Enviar mensagem',
  securityNote: 'Seus dados são tratados com sigilo e conforme a LGPD.',
  requireConsent: false,
  consentText: 'Concordo com o tratamento dos meus dados para retorno.',
  fields: [
    {
      name: 'nome',
      label: 'Nome',
      type: 'text',
      required: true,
      placeholder: 'Seu nome completo',
      enabled: true,
    },
    {
      name: 'telefone',
      label: 'WhatsApp',
      type: 'tel',
      required: true,
      placeholder: '(00) 00000-0000',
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
      label: 'Área de interesse',
      type: 'select',
      required: true,
      placeholder: 'Selecione uma opção',
      enabled: true,
      options: [
        'Direito Civil',
        'Direito de Família',
        'Direito do Trabalho',
        'Outra área jurídica',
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
  shakeOnLoad: false,
  glowEveryMs: 0,
};

export const leadDestination = {
  type: 'centralApi' as 'centralApi',
  apiUrl: LEAD_API_URL,
};

export const areasSection = {
  enabled: true,
  eyebrow: 'Áreas de Atuação',
  title: 'Como podemos ajudar você',
  items: [
    {
      number: '01',
      title: 'Direito Civil',
      description:
        'Contratos, cobranças, indenizações e conflitos do dia a dia, com orientação objetiva sobre prazos e riscos.',
    },
    {
      number: '02',
      title: 'Direito de Família',
      description:
        'Divórcio, pensão, guarda e inventário conduzidos com sensibilidade e discrição.',
    },
    {
      number: '03',
      title: 'Direito do Trabalho',
      description:
        'Defesa de trabalhadores e empresas em rescisões, verbas e processos trabalhistas.',
    },
  ],
};

export const aboutSection = {
  enabled: true,
  image:
    'https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=900&h=900&fit=crop',
  imageAlt: 'Ambiente do escritório de advocacia',
  eyebrow: 'Sobre o Escritório',
  title: 'Atendimento próximo e transparente',
  highlightsTitle: 'Compromissos no atendimento',
  subtitle: '',
  description:
    '[Breve apresentação do advogado e do escritório: formação, tempo de atuação e o jeito de trabalhar.]',
  highlights: [
    {
      title: 'Conversa franca sobre riscos e prazos',
      description: '',
    },
    {
      title: 'Você acompanha cada passo do processo',
      description: '',
    },
    {
      title: 'Retorno rápido pelo WhatsApp',
      description: '',
    },
  ],
};

// Desativado por padrão: só habilite com depoimentos reais e autorização por escrito.
export const testimonialsSection = {
  enabled: false,
  eyebrow: 'Recomendações',
  title: 'O que dizem os clientes',
  items: [] as Array<{ quote: string; author: string; context: string }>,
};

export const howItWorksSection = {
  enabled: false,
  title: 'Como funciona o atendimento',
  subtitle: 'Etapas claras desde o primeiro contato.',
  steps: [
    {
      number: '1',
      icon: 'clipboard',
      title: 'Triagem inicial',
      description: 'Entendemos sua dúvida pelo formulário ou WhatsApp.',
    },
    {
      number: '2',
      icon: 'scan',
      title: 'Análise documental',
      description: 'Verificamos os documentos pertinentes com sigilo profissional.',
    },
    {
      number: '3',
      icon: 'shield',
      title: 'Orientação jurídica',
      description: 'Apresentamos os caminhos legais cabíveis de forma objetiva.',
    },
    {
      number: '4',
      icon: 'smile',
      title: 'Acompanhamento',
      description: 'Condução transparente de cada etapa do processo.',
    },
  ],
};

export const faqSection = {
  enabled: false,
  title: 'Dúvidas frequentes',
  subtitle: 'Esclarecimentos gerais sobre atendimento jurídico.',
  items: [
    {
      question: 'O atendimento inicial pode ser feito pelo WhatsApp?',
      answer: 'Sim. A triagem inicial pode ser realizada de forma digital, com sigilo profissional.',
    },
    {
      question: 'Quais documentos devo separar para a primeira conversa?',
      answer:
        'Documentos pessoais básicos e eventuais contratos, notificações ou comprovantes relacionados à sua dúvida.',
    },
  ],
};

export const contactSection = {
  enabled: true,
  eyebrow: 'Contato',
  title: 'Conte seu caso e receba uma orientação inicial',
  subtitle: 'Preencha ao lado ou chame direto no WhatsApp. Respondemos o mais rápido possível.',
  ctaText: 'Chamar no WhatsApp',
  address: '[Endereço], [Cidade/UF]',
  hours: '[Horário de atendimento]',
  phone: '[Telefone]',
  email: '[E-mail]',
  mapEmbedUrl: '',
};

export const PRIVACY_CONFIG = {
  legalBasis: 'Execução de procedimentos preliminares relacionados a atendimento jurídico',
  purpose: 'Contato e triagem inicial pelo escritório de advocacia',
  retention: 'Pelo período necessário ao atendimento ou conforme solicitação de exclusão',
};

export const footerConfig = {
  cnpj: '',
  professionalReg: 'OAB/[UF] [NÚMERO]',
  social: {
    instagram: '',
    facebook: '',
    youtube: '',
    linkedin: '',
  },
  privacyText:
    'Em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018) e o sigilo profissional da advocacia, os dados informados neste formulário são utilizados exclusivamente para contato e triagem inicial.',
};

export const floatingWhatsApp = {
  enabled: true,
  bubbleText: 'Falar no WhatsApp',
};

export const mobileBarConfig = {
  enabled: true,
  text: 'Falar no WhatsApp',
};

// Módulo Remarketing: ID vazio = ferramenta desativada. Nenhum script carrega sem consentimento.
export const tracking = {
  enableCookieBanner: true,
  requireConsent: true,
  enableRemarketing: true,
  cookieBannerText: 'Usamos cookies para melhorar sua experiência e medir campanhas.',
  cookiesPolicyUrl: '/privacidade',
  ga4Id: import.meta.env.VITE_GA4_ID || '',
  gtmId: import.meta.env.VITE_GTM_ID || '',
  googleAdsId: import.meta.env.VITE_GADS_ID || '',
  metaPixelId: import.meta.env.VITE_META_PIXEL_ID || '',
};

export const SEO = {
  title: `${BRAND_NAME} — Advocacia`,
  description:
    'Defesa séria dos seus direitos, com clareza em cada etapa. Direito Civil, Direito de Família e Direito do Trabalho.',
  keywords: 'advocacia, direito civil, direito de família, direito do trabalho, advogado',
  image: HERO_IMAGE,
  canonicalUrl: '',
};

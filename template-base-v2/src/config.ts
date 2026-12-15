/* ============================================================================
   ARQUIVO DE CONFIGURAÇÃO — IMPLANTE MESTRE (LP FACTORY V2)
   ----------------------------------------------------------------------------
   Tudo que aparece na página vem deste arquivo: textos, cores, imagem,
   WhatsApp, campos do formulário, seções opcionais e integração central.
   ========================================================================== */

/* ------------------------------ 1. IDENTIFICAÇÃO ------------------------ */
export const LP_ID = import.meta.env.VITE_LP_ID || 'implantedontia-v3-blog';
export const LEAD_API_URL = import.meta.env.VITE_LEAD_API_URL || '';

export const BRAND_NAME = 'Implante Real';
export const BRAND_LEGAL_NAME = 'Implante Real Ltda.';
export const BRAND_SLOGAN = 'Respeito e Compromisso é o Nosso Maior Patrimônio';
export const BRAND_CITY = 'São Paulo · Brás';
export const LOGO_PATH = ''; // Ex.: '/img/logo.png' — vazio usa logotipo provisório
export const FAVICON_PATH = '/favicon.png';

/* ------------------------------ 2. WHATSAPP ----------------------------- */
// Somente números com DDI + DDD. Ex.: '5511999999999'
export const WHATSAPP_NUMBER = '5511999999999';

export const whatsapp = {
  messages: {
    header: 'Olá! Vim pelo site da {marca} e gostaria de agendar uma avaliação odontológica.',
    schedule: 'Olá! Gostaria de agendar uma avaliação na {marca}.',
    floating: 'Olá! Tenho dúvidas sobre implantes dentários.',
    mobileBar: 'Olá! Gostaria de falar com a equipe da {marca}.',
    formSuccess:
      'Olá! Me chamo {nome}. Enviei uma solicitação pelo site da {marca} sobre: {situacao}.',
  },
};

/* ------------------------------ 3. TEMA / CORES ------------------------- */
export const theme = {
  dark: '#091A2B',      // Azul marinho profundo
  primary: '#0F2942',   // Azul clínico
  accent: '#0D9488',    // Teal saúde
  button: '#059669',    // Esmeralda de conversão
  buttonHover: '#047857',
  text: '#1E293B',
  cardBg: '#FFFFFF',
};

/* ------------------------------ 4. CABEÇALHO ---------------------------- */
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

/* ------------------------------ 5. HERO --------------------------------- */
export const HERO_IMAGE = '/img/hero-implante.jpg';
export const overlayColor = '#091A2B';
export const overlayOpacity = 0.60;

export const HERO_TITLE = {
  line1: 'Volte a sorrir com',
  line2: 'confiança',
};

export const HERO_BADGE = `${BRAND_NAME} · ${BRAND_CITY}`;

export const HERO_ROTATING_STYLE = {
  color: '#FDE68A', // Cor do texto rotativo
  fontSize: '1.925rem', // Tamanho da fonte (ex.: '1.125rem', '1.25rem', '20px')
  textShadow: '0 2px 6px rgba(255, 254, 254, 0.77)', // Sombra do texto (deixe '' para remover)
};

export const HERO_ROTATING_PHRASES = 
  [
  'Falta um ou mais dentes e isso incomoda ao sorrir?',
  'Sente desconforto ou insegurança ao mastigar?',
  'A prótese móvel machuca ou sai do lugar ao falar?',
  'Quer recuperar a naturalidade e a firmeza do sorriso?',
  'Busca atendimento acolhedor no Brás, em São Paulo?',
  'Agende sua avaliação e conheça as opções para o seu caso.',
];

export const HERO_SUBTITLE =
  'Tratamentos especializados em implantes dentários, prótese protocolo e reabilitação oral com planejamento individualizado e atendimento humanizado.';

export const HERO_TRUST_BADGES = [
  'Avaliação individualizada',
  'Planejamento clínico seguro',
  'Acompanhamento em todas as etapas',
];

/* ------------------------------ 6. FAIXA DE CONFIANÇA ------------------- */
export const TRUST_BAR_ITEMS = [
  { icon: 'clock', text: 'Atendimento sem pressa' },
  { icon: 'clipboard', text: 'Análise do seu caso' },
  { icon: 'shield', text: 'Protocolos de biossegurança' },
  { icon: 'heart', text: 'Cuidado humanizado' },
];

/* ------------------------------ 7. FORMULÁRIO --------------------------- */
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
  title: 'Agende sua avaliação',
  subtitle: 'Preencha em 30 segundos. Retornamos pelo WhatsApp.',
  submitText: 'Solicitar avaliação pelo WhatsApp',
  securityNote: 'Seus dados estão protegidos conforme a LGPD.',
  requireConsent: false,
  consentText: 'Concordo com o tratamento dos meus dados para agendamento.',
  fields: [
    {
      name: 'nome',
      label: 'Seu nome completo',
      type: 'text',
      required: true,
      placeholder: 'Ex.: Maria Aparecida Silva',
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
      label: 'Qual é a sua necessidade?',
      type: 'select',
      required: true,
      placeholder: 'Selecione uma opção',
      enabled: true,
      options: [
        'Implante dentário unitário',
        'Implantes múltiplos',
        'Prótese protocolo (fixa)',
        'Reabilitação oral completa',
        'Avaliação inicial',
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

/* ------------------------------ 8. DESTINO DOS LEADS (API CENTRAL) ------ */
export const leadDestination = {
  type: 'centralApi' as 'centralApi',
  apiUrl: LEAD_API_URL,
};

/* ------------------------------ 9. SEÇÕES OPCIONAIS --------------------- */
export const aboutSection = {
  enabled: true,
  title: 'Quem somos',
  subtitle: 'Respeito, acolhimento e planejamento individualizado para o seu sorriso.',
  description:
    'A Implante Real (Implante Real Ltda.) atua em São Paulo, na região do Brás, oferecendo atendimento odontológico focado em implantes dentários e reabilitação oral com transparência em cada etapa.',
  highlights: [
    {
      title: 'Atendimento Humanizado',
      description: 'Escuta atenta e ambiente acolhedor desde a primeira avaliação.',
    },
    {
      title: 'Planejamento Individual',
      description: 'Cada caso é avaliado com exames e critérios clínicos específicos.',
    },
    {
      title: 'Acompanhamento Contínuo',
      description: 'Orientação clara antes, durante e após o procedimento.',
    },
  ],
};

export const howItWorksSection = {
  enabled: true,
  title: 'Como funciona o tratamento',
  subtitle: 'Etapas organizadas e transparentes, respeitando o tempo de cada paciente.',
  steps: [
    {
      number: '1',
      icon: 'clipboard',
      title: 'Avaliação inicial',
      description: 'Exame clínico e conversa sobre suas necessidades e objetivos.',
    },
    {
      number: '2',
      icon: 'scan',
      title: 'Exames e planejamento',
      description: 'Análise de exames de imagem para definir o plano adequado.',
    },
    {
      number: '3',
      icon: 'shield',
      title: 'Procedimento seguro',
      description: 'Instalação do implante com anestesia local e foco no conforto.',
    },
    {
      number: '4',
      icon: 'smile',
      title: 'Prótese e novo sorriso',
      description: 'Após a cicatrização, instalação da prótese definitiva.',
    },
  ],
};

export const faqSection = {
  enabled: true,
  title: 'Dúvidas frequentes',
  subtitle: 'Informações responsáveis para ajudar você antes da avaliação.',
  items: [
    {
      question: 'O procedimento de implante dói?',
      answer:
        'O procedimento é realizado com anestesia local para proporcionar conforto. No pós-operatório, são passadas orientações e medicações adequadas.',
    },
    {
      question: 'Quanto tempo demora o tratamento?',
      answer:
        'O prazo varia conforme cada caso, dependendo da cicatrização óssea e do tipo de prótese planejada.',
    },
    {
      question: 'Posso substituir a dentadura móvel por prótese fixa?',
      answer:
        'Em muitos casos, sim. A indicação da prótese protocolo depende da avaliação clínica e dos exames de imagem.',
    },
    {
      question: 'Como saber o investimento necessário?',
      answer:
        'O orçamento é apresentado de forma transparente após a avaliação individual e definição do plano de tratamento.',
    },
  ],
};

export const contactSection = {
  enabled: true,
  title: 'Contato e localização',
  address: 'Av. Paulista, 100 - Bela Vista - São Paulo - SP',
  hours: 'Segunda a Sexta: 09:00h às 17:00h',
  phone: '(11) 99999-9999 (Informar)',
  email: 'contato@implantereal.com.br (Informar)',
  mapEmbedUrl: '',
};

/* ------------------------------ 10. RODAPÉ & PRIVACIDADE ---------------- */
export const PRIVACY_CONFIG = {
  legalBasis: 'Execução de procedimentos preliminares relacionados a atendimento',
  purpose: 'Contato para agendamento de avaliação odontológica',
  retention: 'Pelo período necessário ao atendimento ou conforme solicitação de exclusão',
};

export const footerConfig = {
  cnpj: '',
  professionalReg: 'CRO-SP (Informar quando aplicável)',
  social: {
    instagram: 'https://instagram.com/implante-real/',
    facebook: 'https://facebook.com/implante-real/',
    youtube: '',
    linkedin: 'https://linkedin.com/in/implante-real/',
  },
  privacyText:
    'Em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018), os dados informados neste formulário são utilizados exclusivamente para contato e agendamento de avaliação pela Implante Real (Implante Real Ltda.).',
};

/* ------------------------------ 11. CONVERSÃO & RASTREAMENTO ------------ */
export const floatingWhatsApp = {
  enabled: true,
  bubbleText: 'Fale com a gente',
};

export const mobileBarConfig = {
  enabled: true,
  text: 'Agendar avaliação',
};

export const tracking = {
  enableCookieBanner: true,     // Liga/desliga o banner discreto de cookies
  requireConsent: true,         // Só carrega Pixel/Ads/GA4 após o visitante aceitar
  enableRemarketing: true,      // Ativa tags de remarketing (Meta Pixel e Google Ads)
  cookieBannerText: 'Usamos cookies para melhorar sua experiência e medir campanhas.',
  cookiesPolicyUrl: '/privacidade',
  ga4Id: import.meta.env.VITE_GA4_ID || '',
  gtmId: import.meta.env.VITE_GTM_ID || '',
  googleAdsId: '',              // Ex.: 'AW-123456789'
  metaPixelId: import.meta.env.VITE_META_PIXEL_ID || '',
};

export const SEO = {
  title: `${BRAND_NAME} — Implantes Dentários`,
  description:
    'Implantes dentários, prótese protocolo e reabilitação oral em São Paulo (Brás) com planejamento individualizado.',
  image: HERO_IMAGE,
  canonicalUrl: '',
};

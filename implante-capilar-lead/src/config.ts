/* ============================================================================
   ARQUIVO DE CONFIGURAÇÃO — 99 CAPILAR (IMPLANTE CAPILAR)
   ----------------------------------------------------------------------------
   Tudo que aparece na página vem deste arquivo: textos, cores, imagem,
   WhatsApp, campos do formulário, seções opcionais e destino dos leads.
   ========================================================================== */

/* ------------------------------ 1. MARCA -------------------------------- */
export const BRAND_NAME = '99 Capilar';
export const BRAND_SLOGAN = 'Solução Definitiva para Queda de Cabelo';
export const BRAND_CITY = 'São Paulo';
export const LOGO_PATH = ''; // Ex.: '/img/logo.png' — vazio usa logotipo provisório
export const FAVICON_PATH = '/favicon.png';

/* ------------------------------ 2. WHATSAPP ----------------------------- */
// Somente números com DDI + DDD. Ex.: '5511999999999'
export const WHATSAPP_NUMBER = '5511999999999';

export const whatsapp = {
  messages: {
    header: 'Olá! Vim pelo site da {marca} e gostaria de agendar uma avaliação capilar.',
    schedule: 'Olá! Gostaria de agendar uma avaliação na {marca}.',
    floating: 'Olá! Tenho dúvidas sobre implante capilar.',
    mobileBar: 'Olá! Gostaria de falar com um especialista da {marca}.',
    formSuccess:
      'Olá! Me chamo {nome}. Preenchi o formulário no site da {marca}. Minha situação: {situacao}.',
  },
};

/* ------------------------------ 3. TEMA / CORES ------------------------- */
export const theme = {
  dark: '#111827',      // Grafite profundo (cabeçalho e rodapé)
  primary: '#1F2937',   // Cinza carvão sofisticado
  accent: '#D97706',    // Âmbar / Dourado clínico
  button: '#059669',    // Esmeralda de alta conversão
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
    { label: 'Como funciona', id: 'como-funciona' },
    { label: 'Dúvidas', id: 'duvidas' },
    { label: 'Contato', id: 'contato' },
  ],
};

/* ------------------------------ 5. HERO --------------------------------- */
export const HERO_IMAGE = 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1067&fit=crop';
export const overlayColor = '#111827';
export const overlayOpacity = 0.74;

export const HERO_TITLE = {
  line1: 'Recupere seus fios com',
  line2: 'naturalidade',
};

export const HERO_BADGE = `${BRAND_NAME} · ${BRAND_CITY}`;

export const HERO_ROTATING_PHRASES = [
  'A queda de cabelo tem afetado sua autoestima?',
  'Percebe entradas ou falhas cada vez mais visíveis?',
  'Já tentou soluções que não trouxeram o resultado esperado?',
  'Quer entender como funciona o implante capilar moderno?',
  'Busca um procedimento discreto, planejado para o seu caso?',
  'Agende sua avaliação e tire todas as suas dúvidas.',
];

export const HERO_SUBTITLE =
  'Atendimento especializado em implante capilar para homens e mulheres com perda de cabelo parcial ou total, com planejamento individualizado.';

export const HERO_TRUST_BADGES = [
  'Avaliação capilar individualizada',
  'Atendimento para homens e mulheres',
  'Acompanhamento médico em todas as etapas',
];

/* ------------------------------ 6. FAIXA DE CONFIANÇA ------------------- */
export const TRUST_BAR_ITEMS = [
  { icon: 'clock', text: 'Atendimento rápido' },
  { icon: 'clipboard', text: 'Análise do seu caso' },
  { icon: 'shield', text: 'Transparência e segurança' },
  { icon: 'heart', text: 'Acompanhamento completo' },
];

/* ------------------------------ 7. FORMULÁRIO --------------------------- */
export interface FormFieldConfig {
  name: string;
  label: string;
  type: 'text' | 'tel' | 'email' | 'select' | 'textarea';
  required: boolean;
  placeholder?: string;
  options?: string[];
}

export const formConfig = {
  mode: 'native' as 'native' | 'embed',
  title: 'Fale com um especialista',
  subtitle: 'Preencha em 30 segundos. É grátis.',
  submitText: 'Quero agendar minha avaliação',
  securityNote: 'Seus dados estão protegidos conforme a LGPD.',
  requireConsent: false,
  consentText: 'Concordo em receber contato da clínica para agendamento.',
  fields: [
    {
      name: 'nome',
      label: 'Seu nome completo',
      type: 'text',
      required: true,
      placeholder: 'Ex.: Carlos Eduardo Santos',
    },
    {
      name: 'telefone',
      label: 'WhatsApp com DDD',
      type: 'tel',
      required: true,
      placeholder: '(11) 99999-9999',
    },
    {
      name: 'email',
      label: 'E-mail (opcional)',
      type: 'email',
      required: false,
      placeholder: 'seuemail@exemplo.com',
    },
    {
      name: 'situacao',
      label: 'Qual é a sua situação?',
      type: 'select',
      required: true,
      placeholder: 'Selecione uma opção',
      options: [
        'Entradas ou falhas localizadas',
        'Perda parcial no topo da cabeça (coroa)',
        'Perda capilar avançada ou total',
        'Queda de cabelo feminina / afinamento',
        'Quero fazer uma avaliação capilar',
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

/* ------------------------------ 8. DESTINO DOS LEADS -------------------- */
export const leadDestination = {
  type: 'whatsappOnly' as 'webhook' | 'googleSheets' | 'hubspot' | 'whatsappOnly',
  webhookUrl: '',
  googleSheetsUrl: '',
  hubspotPortalId: '',
  hubspotFormGuid: '',
};

/* ------------------------------ 9. SEÇÕES OPCIONAIS --------------------- */
export const howItWorksSection = {
  enabled: true,
  title: 'Como funciona o tratamento',
  subtitle: 'Etapas claras e acompanhamento próximo, respeitando as características de cada paciente.',
  steps: [
    {
      number: '1',
      icon: 'clipboard',
      title: 'Avaliação capilar',
      description: 'Análise detalhada da área doadora, grau de calvície e histórico clínico.',
    },
    {
      number: '2',
      icon: 'scan',
      title: 'Planejamento personalizado',
      description: 'Definição da linha frontal e da densidade adequada para um visual natural.',
    },
    {
      number: '3',
      icon: 'shield',
      title: 'Procedimento seguro',
      description: 'Realizado com anestesia local e equipe especializada, focado no seu conforto.',
    },
    {
      number: '4',
      icon: 'smile',
      title: 'Acompanhamento contínuo',
      description: 'Orientações de pós-procedimento e acompanhamento da evolução dos fios.',
    },
  ],
};

export const faqSection = {
  enabled: true,
  title: 'Dúvidas frequentes',
  subtitle: 'Respostas claras e responsáveis sobre implante capilar para homens e mulheres.',
  items: [
    {
      question: 'O implante capilar funciona para homens e mulheres?',
      answer:
        'Sim. Tanto homens quanto mulheres com perda capilar parcial ou total podem realizar o procedimento, desde que haja indicação após a avaliação médica e área doadora adequada.',
    },
    {
      question: 'O implante capilar é definitivo?',
      answer:
        'Os folículos transplantados são retirados de uma área doadora geneticamente mais resistente à queda, o que proporciona durabilidade ao tratamento. Os cuidados contínuos são orientados na consulta.',
    },
    {
      question: 'O procedimento é feito em uma sessão?',
      answer:
        'Em muitos casos, o procedimento é realizado em uma única sessão com anestesia local. A duração e a necessidade de etapas adicionais dependem da extensão da área avaliada.',
    },
    {
      question: 'Qual o preço do implante capilar?',
      answer:
        'O investimento varia conforme a extensão da área, a quantidade de folículos necessários e o planejamento individual. O orçamento é apresentado de forma transparente após a avaliação.',
    },
    {
      question: 'Como funciona a recuperação após o procedimento?',
      answer:
        'A recuperação costuma ser tranquila, seguindo as orientações médicas de higienização e repouso relativo nos primeiros dias. A evolução dos fios acontece de forma gradual ao longo dos meses.',
    },
  ],
};

export const contactSection = {
  enabled: true,
  title: 'Contato e localização',
  address: 'Av. Paulista, 1000 — Bela Vista, São Paulo - SP (Endereço provisório)',
  hours: 'Segunda a Sexta: 08h30 às 18h30 | Sábado: 08h30 às 13h00',
  phone: '(11) 99999-9999',
  email: 'contato@99capilar.com.br',
  mapEmbedUrl: '',
};

/* ------------------------------ 10. RODAPÉ & PRIVACIDADE ---------------- */
export const footerConfig = {
  cnpj: '',
  professionalReg: '',
  social: {
    instagram: '',
    facebook: '',
    youtube: '',
  },
  privacyText:
    'Em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018), os dados informados neste formulário (nome, telefone, e-mail e situação capilar) são utilizados exclusivamente para entrar em contato e agendar sua avaliação na 99 Capilar. Não compartilhamos nem vendemos suas informações a terceiros.',
};

/* ------------------------------ 11. CONVERSÃO & RASTREAMENTO ------------ */
export const floatingWhatsApp = {
  enabled: true,
  bubbleText: 'Fale com a gente',
};

export const mobileBarConfig = {
  enabled: true,
  text: 'Falar com especialista',
};

export const tracking = {
  metaPixelId: '',
  googleTagId: '',
  requireConsent: false,
};

export const SEO = {
  title: `${BRAND_NAME} — ${BRAND_SLOGAN}`,
  description:
    'Implante capilar em São Paulo para homens e mulheres com perda de cabelo parcial ou total. Planejamento individualizado e atendimento acolhedor.',
  image: HERO_IMAGE,
  canonicalUrl: '',
};

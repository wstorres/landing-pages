/* ============================================================================
   ARQUIVO DE CONFIGURAÇÃO — MEXA SÓ AQUI
   ----------------------------------------------------------------------------
   Tudo que aparece na página vem deste arquivo: textos, cores, imagem,
   WhatsApp, campos do formulário, seções opcionais e destino dos leads.
   ========================================================================== */

/* ------------------------------ 1. MARCA -------------------------------- */
export const BRAND_NAME = 'OdontoImplante';
export const BRAND_SLOGAN = 'Seu sorriso com segurança e naturalidade';
export const BRAND_CITY = 'São Paulo';
export const LOGO_PATH = ''; // Ex.: '/img/logo.png' — vazio usa logotipo provisório
export const FAVICON_PATH = '/favicon.png';

/* ------------------------------ 2. WHATSAPP ----------------------------- */
// Somente números com DDI + DDD. Ex.: '5511999999999'
export const WHATSAPP_NUMBER = '5511999999999';

export const whatsapp = {
  messages: {
    header: 'Olá! Vim pelo site da {marca} e gostaria de agendar uma avaliação para implante dentário.',
    schedule: 'Olá! Gostaria de agendar uma avaliação na {marca}.',
    floating: 'Olá! Tenho dúvidas sobre implantes dentários.',
    mobileBar: 'Olá! Gostaria de falar com um especialista da {marca}.',
    formSuccess:
      'Olá! Me chamo {nome}. Preenchi o formulário no site da {marca}. Minha situação: {situacao}.',
  },
};

/* ------------------------------ 3. TEMA / CORES ------------------------- */
export const theme = {
  dark: '#091A2B',
  primary: '#0F2942',
  accent: '#0D9488',
  button: '#059669',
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
export const HERO_IMAGE = '/img/hero-implante.jpg';
export const overlayColor = '#091A2B';
export const overlayOpacity = 0.72;

export const HERO_TITLE = {
  line1: 'Volte a sorrir com',
  line2: 'confiança',
};

export const HERO_BADGE = `${BRAND_NAME} · ${BRAND_CITY}`;

export const HERO_ROTATING_PHRASES = [
  'Falta um ou mais dentes e isso incomoda ao sorrir?',
  'Sente insegurança ao mastigar alimentos mais firmes?',
  'A prótese móvel machuca ou sai do lugar ao falar?',
  'Quer recuperar o conforto e a naturalidade do sorriso?',
  'Busca um tratamento planejado para a sua idade e saúde?',
  'Agende sua avaliação e conheça suas opções.',
];

export const HERO_SUBTITLE =
  'Tratamentos especializados em implantes dentários para homens e mulheres 40+, com planejamento individualizado e atendimento acolhedor.';

export const HERO_TRUST_BADGES = [
  'Avaliação individualizada',
  'Planejamento digital e seguro',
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
}

export const formConfig = {
  mode: 'native' as 'native' | 'embed',
  title: 'Fale com um especialista',
  subtitle: 'Preencha em 30 segundos. Nossa equipe retorna pelo WhatsApp.',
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
      placeholder: 'Ex.: Maria Aparecida Silva',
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
        'Falta 1 dente',
        'Faltam 2 ou mais dentes',
        'Uso dentadura / prótese móvel e quero fixa',
        'Quero fazer uma avaliação geral',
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
  subtitle: 'Etapas claras e acompanhamento próximo, respeitando o tempo de cada paciente.',
  steps: [
    {
      number: '1',
      icon: 'clipboard',
      title: 'Avaliação inicial',
      description: 'Conversa acolhedora para ouvir suas necessidades e avaliar sua saúde bucal.',
    },
    {
      number: '2',
      icon: 'scan',
      title: 'Exames e planejamento',
      description: 'Solicitação de exames de imagem para planejar o implante com precisão.',
    },
    {
      number: '3',
      icon: 'shield',
      title: 'Procedimento seguro',
      description: 'Instalação do implante com anestesia local e foco no seu conforto.',
    },
    {
      number: '4',
      icon: 'smile',
      title: 'Prótese e novo sorriso',
      description: 'Após a cicatrização, instalamos a prótese definitiva com aparência natural.',
    },
  ],
};

export const faqSection = {
  enabled: true,
  title: 'Dúvidas frequentes',
  subtitle: 'Informações responsáveis para ajudar você a dar o próximo passo com tranquilidade.',
  items: [
    {
      question: 'Quem tem mais de 40, 50 ou 60 anos pode fazer implante dentário?',
      answer:
        'Sim. A idade por si só não impede o tratamento. O que avaliamos na consulta inicial são as condições de saúde geral e a estrutura óssea de cada paciente.',
    },
    {
      question: 'O procedimento de implante dói?',
      answer:
        'O procedimento é feito com anestesia local para proporcionar conforto. Após o atendimento, orientamos os cuidados e medicações adequadas para um pós-operatório tranquilo.',
    },
    {
      question: 'Quanto tempo leva todo o tratamento?',
      answer:
        'O prazo varia conforme cada caso, dependendo da cicatrização óssea (osseointegração) e do tipo de prótese indicada. Tudo é explicado na avaliação.',
    },
    {
      question: 'Posso substituir a dentadura móvel por prótese fixa sobre implantes?',
      answer:
        'Em muitos casos, sim. A prótese protocolo sobre implantes oferece mais estabilidade ao falar e mastigar. A indicação depende da avaliação clínica e dos exames.',
    },
    {
      question: 'Como saber o valor do tratamento?',
      answer:
        'O investimento depende da quantidade de implantes e do tipo de prótese necessários. Por isso, o orçamento é apresentado de forma transparente após a avaliação individual.',
    },
  ],
};

export const contactSection = {
  enabled: true,
  title: 'Contato e localização',
  address: 'Av. Paulista, 1000 — Bela Vista, São Paulo - SP (Endereço provisório)',
  hours: 'Segunda a Sexta: 08h30 às 18h30 | Sábado: 08h30 às 13h00',
  phone: '(11) 99999-9999',
  email: 'contato@odontoimplante.com.br',
  mapEmbedUrl: '', // Opcional: cole aqui o src do iframe do Google Maps
};

/* ------------------------------ 10. RODAPÉ & PRIVACIDADE ---------------- */
export const footerConfig = {
  cnpj: '', // Opcional: '00.000.000/0001-00'
  professionalReg: '', // Opcional: 'CRO-SP 00000'
  social: {
    instagram: '',
    facebook: '',
    youtube: '',
  },
  privacyText:
    'Em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018), os dados informados neste formulário (nome, telefone, e-mail e situação clínica) são utilizados exclusivamente para entrar em contato e agendar sua avaliação odontológica. Não compartilhamos nem vendemos suas informações a terceiros.',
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
  title: `${BRAND_NAME} — Implantes Dentários`,
  description:
    'Tratamentos especializados em implantes dentários para homens e mulheres 40+. Planejamento individualizado e atendimento acolhedor.',
  image: HERO_IMAGE,
  canonicalUrl: '',
};

/* ============================================================================
   ARQUIVO DE CONFIGURAÇÃO — ANDRADE & GUITIERRE ARQUITETURA
   ----------------------------------------------------------------------------
   Tudo que aparece na página vem deste arquivo: textos, cores, imagem,
   WhatsApp, campos do formulário, seções opcionais e destino dos leads.
   ========================================================================== */

/* ------------------------------ 1. MARCA -------------------------------- */
export const BRAND_NAME = 'Andrade & Gutierre Arquitetura';
export const BRAND_SLOGAN = 'Transformamos projetos em realidade com estilo e inteligência';
export const BRAND_CITY = 'São Paulo';
export const LOGO_PATH = ''; // Ex.: '/img/logo.png' — vazio usa logotipo provisório
export const FAVICON_PATH = '/favicon.png';

/* ------------------------------ 2. WHATSAPP ----------------------------- */
// Somente números com DDI + DDD. Ex.: '5511999999999'
export const WHATSAPP_NUMBER = '5511999999999';

export const whatsapp = {
  messages: {
    header: 'Olá! Vim pelo site da {marca} e gostaria de solicitar um orçamento.',
    schedule: 'Olá! Gostaria de agendar uma reunião técnica com a {marca}.',
    floating: 'Olá! Precisa de projeto arquitetônico, regularização ou alvará?',
    mobileBar: 'Olá! Gostaria de falar com um arquiteto da {marca}.',
    formSuccess:
      'Olá! Me chamo {nome}. Preenchi o formulário no site da {marca}. Minha demanda: {situacao}.',
  },
};

/* ------------------------------ 3. TEMA / CORES ------------------------- */
export const theme = {
  dark: '#18181B',      // Grafite arquitetônico
  primary: '#27272A',   // Carvão contemporâneo
  accent: '#047857',    // Terracota / cobre elegante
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
    { label: 'Como funciona', id: 'como-funciona' },
    { label: 'Dúvidas', id: 'duvidas' },
    { label: 'Contato', id: 'contato' },
  ],
};

/* ------------------------------ 5. HERO --------------------------------- */
export const HERO_IMAGE =
  'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1067&fit=crop';
export const overlayColor = '#18181B';
export const overlayOpacity = 0.45;

export const HERO_TITLE = {
  line1: 'ARQUITETURA',
  line2: 'com estilo e precisão',
};

export const HERO_BADGE = `${BRAND_NAME} · ${BRAND_CITY}`;

export const HERO_ROTATING_PHRASES = [
  'Precisa de projeto arquitetônico, planta ou aprovação na prefeitura?',
  'Vai construir ou reformar e quer evitar retrabalho e atrasos?',
  'Busca regularização de imóvel, alvará ou laudo técnico?',
  'Quer otimizar espaços com estética, funcionalidade e inteligência?',
  'Precisa de suporte técnico para incorporação ou obra?',
  'Solicite um atendimento e tire seu projeto do papel.',
];

export const HERO_SUBTITLE =
  'Soluções completas em projetos arquitetônicos, adequações, regularizações, reformas e alvarás para construtores, engenheiros, incorporadoras e pessoas físicas.';

export const HERO_TRUST_BADGES = [
  'Projetos e plantas técnicas',
  'Aprovação em prefeituras e cartórios',
  'Atendimento para obras e incorporações',
  'Regularizações de imóveis',

];

/* ------------------------------ 6. FAIXA DE CONFIANÇA ------------------- */
export const TRUST_BAR_ITEMS = [
  { icon: 'clock', text: 'Atendimento ágil' },
  { icon: 'clipboard', text: 'Análise técnica completa' },
  { icon: 'shield', text: 'Conformidade legal e técnica' },
  { icon: 'heart', text: 'Acompanhamento de ponta a ponta' },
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
  title: 'Fale com um arquiteto',
  subtitle: 'Descreva sua necessidade em 30 segundos e receba atendimento técnico.',
  submitText: 'Solicitar atendimento técnico',
  securityNote: 'Seus dados estão protegidos conforme a LGPD.',
  requireConsent: false,
  consentText: 'Concordo em receber contato do escritório para atendimento.',
  fields: [
    {
      name: 'nome',
      label: 'Seu nome completo',
      type: 'text',
      required: true,
      placeholder: 'Ex.: Mariana Andrade',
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
      label: 'Qual é a sua necessidade?',
      type: 'select',
      required: true,
      placeholder: 'Selecione uma opção',
      options: [
        'Projeto arquitetônico / planta',
        'Regularização de imóvel (Prefeitura / Cartório)',
        'Alvará de construção ou funcionamento',
        'Reforma ou adequação de imóvel',
        'Laudo técnico / consultoria para obra',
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
  title: 'Como funciona o atendimento',
  subtitle: 'Do levantamento inicial à aprovação e execução, com clareza em cada etapa.',
  steps: [
    {
      number: '1',
      icon: 'clipboard',
      title: 'Briefing técnico',
      description: 'Entendimento do imóvel, terreno, objetivos da obra ou pendência documental.',
    },
    {
      number: '2',
      icon: 'scan',
      title: 'Estudo e viabilidade',
      description: 'Análise de legislação municipal, zoneamento, normas técnicas e prazos.',
    },
    {
      number: '3',
      icon: 'shield',
      title: 'Projeto e documentação',
      description: 'Elaboração de plantas, memoriais, laudos ou processos de alvará e regularização.',
    },
    {
      number: '4',
      icon: 'smile',
      title: 'Acompanhamento',
      description: 'Suporte técnico junto a prefeituras, cartórios e equipe de execução.',
    },
  ],
};

export const faqSection = {
  enabled: true,
  title: 'Dúvidas frequentes',
  subtitle: 'Esclarecimentos sobre projetos arquitetônicos, regularizações, alvarás e reformas.',
  items: [
    {
      question: 'Vocês atendem tanto pessoas físicas quanto construtores e incorporadoras?',
      answer:
        'Sim. Desenvolvemos projetos residenciais, comerciais e corporativos, além de prestar suporte técnico em regularizações, alvarás e laudos para engenheiros, construtores e incorporadoras.',
    },
    {
      question: 'Como funciona a regularização de imóvel na prefeitura e no cartório?',
      answer:
        'Realizamos o levantamento técnico da edificação existente, elaboramos as plantas e memoriais necessários e protocolamos o processo junto aos órgãos competentes para emissão de Habite-se e averbação.',
    },
    {
      question: 'É necessário projeto e alvará para reformas?',
      answer:
        'Dependendo do tipo de intervenção (alteração estrutural, ampliação de área ou mudança de uso), a prefeitura e o condomínio exigem projeto aprovado, ART/RRT e alvará.',
    },
    {
      question: 'Quanto tempo leva para elaborar um projeto ou aprovar um alvará?',
      answer:
        'O prazo varia conforme a complexidade do projeto e o tempo de análise de cada prefeitura ou cartório. Apresentamos uma estimativa realista logo após o briefing inicial.',
    },
  ],
};

export const contactSection = {
  enabled: true,
  title: 'Contato e localização',
  address: 'Av. Paulista, 1000 — Bela Vista, São Paulo - SP (Endereço provisório)',
  hours: 'Segunda a Sexta: 09h00 às 18h00',
  phone: '(11) 99999-9999',
  email: 'contato@andradeguitierre.arq.br',
  mapEmbedUrl: '',
};

/* ------------------------------ 10. RODAPÉ & PRIVACIDADE ---------------- */
export const footerConfig = {
  cnpj: '',
  professionalReg: 'CAU/SP (Informar número de registro)',
  social: {
    instagram: '',
    facebook: '',
    youtube: '',
  },
  privacyText:
    'Em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018), os dados informados neste formulário são utilizados exclusivamente para contato e atendimento técnico pelo escritório Andrade & Guitierre Arquitetura.',
};

/* ------------------------------ 11. CONVERSÃO & RASTREAMENTO ------------ */
export const floatingWhatsApp = {
  enabled: true,
  bubbleText: 'Fale com a gente',
};

export const mobileBarConfig = {
  enabled: true,
  text: 'Falar com arquiteto',
};

export const tracking = {
  metaPixelId: '',
  googleTagId: '',
  requireConsent: false,
};

export const SEO = {
  title: `${BRAND_NAME} — ${BRAND_SLOGAN}`,
  description:
    'Projetos arquitetônicos, plantas, adequações, regularizações, reformas, alvarás, prefeituras, cartórios e laudos técnicos.',
  image: HERO_IMAGE,
  canonicalUrl: '',
};

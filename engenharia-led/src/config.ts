/* ============================================================================
   ARQUIVO DE CONFIGURAÇÃO — ENGENHARIA MESTRE (LP FACTORY V2)
   ----------------------------------------------------------------------------
   Tudo que aparece na página vem deste arquivo: textos, cores, imagem,
   WhatsApp, campos do formulário, seções opcionais e integração central.
   ========================================================================== */

/* ------------------------------ 1. IDENTIFICAÇÃO ------------------------ */
export const LP_ID = import.meta.env.VITE_LP_ID || 'engenharia-led';
export const LEAD_API_URL = import.meta.env.VITE_LEAD_API_URL || '';

export const BRAND_NAME = 'Engenharia Mestre';
export const BRAND_LEGAL_NAME = 'Engenharia Master Ltda.';
export const BRAND_SLOGAN = 'Respeito e Compromisso é o Nosso Maior Patrimônio';
export const BRAND_CITY = 'São Paulo · Brás';
export const LOGO_PATH = ''; // Ex.: '/img/logo.png' — vazio usa logotipo provisório
export const FAVICON_PATH = '/favicon.png';

/* ------------------------------ 2. WHATSAPP ----------------------------- */
// Somente números com DDI + DDD. Ex.: '5511999999999'
export const WHATSAPP_NUMBER = '5511999999999';

export const whatsapp = {
  messages: {
    header: 'Olá! Vim pelo site da {marca} e gostaria de solicitar uma proposta técnica.',
    schedule: 'Olá! Gostaria de agendar uma conversa técnica com a {marca}.',
    floating: 'Olá! Precisa de projeto elétrico, segurança do trabalho ou adequação de obra?',
    mobileBar: 'Olá! Gostaria de falar com a equipe da {marca}.',
    formSuccess:
      'Olá! Me chamo {nome}. Enviei uma solicitação pelo site da {marca} sobre: {situacao}.',
  },
};

/* ------------------------------ 3. TEMA / CORES ------------------------- */
export const theme = {
  dark: '#0F172A',      // Azul-aço escuro
  primary: '#1E293B',   // Ardósia engenharia
  accent: '#D97706',    // Âmbar segurança do trabalho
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
export const HERO_IMAGE =
  'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1067&fit=crop';
export const overlayColor = '#0F172A';
export const overlayOpacity = 0.60;

export const HERO_TITLE = {
  line1: 'Engenharia Elétrica e',
  line2: 'Segurança do Trabalho',
};

export const HERO_BADGE = `${BRAND_NAME} · ${BRAND_CITY}`;

export const HERO_ROTATING_PHRASES = [
  'Precisa de projeto elétrico ou adequação técnica para sua obra?',
  'Sua construtora ou empreiteira busca conformidade em Segurança do Trabalho?',
  'Precisa regularizar instalações elétricas comerciais ou industriais?',
  'Quer evitar embargos, multas e retrabalhos na execução da obra?',
  'Busca acompanhamento técnico responsável em São Paulo e região do Brás?',
  'Solicite uma avaliação técnica com nossa equipe.',
];

export const HERO_SUBTITLE =
  'Projetos de Engenharia Elétrica, Engenharia de Segurança do Trabalho e Adequações de Obras para empreiteiras, construtoras e empresários da construção civil.';

export const HERO_TRUST_BADGES = [
  'Atendimento para construtoras e empreiteiras',
  'Projetos e adequações conforme normas técnicas',
  'Atuação em São Paulo / Brás e região',
];

/* ------------------------------ 6. FAIXA DE CONFIANÇA ------------------- */
export const TRUST_BAR_ITEMS = [
  { icon: 'clock', text: 'Atendimento ágil' },
  { icon: 'clipboard', text: 'Análise técnica da obra' },
  { icon: 'shield', text: 'Conformidade normativa' },
  { icon: 'heart', text: 'Compromisso com prazos' },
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
  title: 'Solicite seu orçamento',
  subtitle: 'Preencha em 30 segundos. Retornamos pelo WhatsApp.',
  submitText: 'Solicitar orçamento pelo WhatsApp',
  securityNote: 'Seus dados estão protegidos conforme a LGPD.',
  requireConsent: false,
  consentText: 'Concordo com o tratamento dos meus dados para retorno comercial desta solicitação.',
  fields: [
    {
      name: 'nome',
      label: 'Seu nome completo',
      type: 'text',
      required: true,
      placeholder: 'Ex.: Marcos Oliveira',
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
        'Projeto de Engenharia Elétrica',
        'Engenharia de Segurança do Trabalho',
        'Adequação de Obra / Instalações',
        'Laudo Técnico / Conformidade NR',
        'Consultoria para Construtora / Empreiteira',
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
  subtitle: 'Engenharia aplicada com respeito, técnica e compromisso em cada obra.',
  description:
    'A Engenharia Mestre (Engenharia Master Ltda.) atua no desenvolvimento de projetos de Engenharia Elétrica, Engenharia de Segurança do Trabalho e adequações de obras em São Paulo, com foco na região do Brás e atendimento a empreiteiras, construtoras e empresários da construção civil.',
  highlights: [
    {
      title: 'Projetos Elétricos',
      description: 'Dimensionamento e planejamento técnico para obras comerciais, industriais e prediais.',
    },
    {
      title: 'Segurança do Trabalho',
      description: 'Adequações e documentação técnica voltadas à proteção das equipes e conformidade legal.',
    },
    {
      title: 'Adequações de Obras',
      description: 'Soluções práticas para regularizar instalações existentes e evitar paralisações.',
    },
  ],
};

export const howItWorksSection = {
  enabled: true,
  title: 'Como funciona o atendimento',
  subtitle: 'Processo técnico organizado para atender construtoras, empreiteiras e empresas.',
  steps: [
    {
      number: '1',
      icon: 'clipboard',
      title: 'Levantamento inicial',
      description: 'Entendemos o escopo da obra, prazos e necessidades elétricas ou de segurança.',
    },
    {
      number: '2',
      icon: 'scan',
      title: 'Análise técnica',
      description: 'Avaliamos plantas, instalações existentes e requisitos normativos aplicáveis.',
    },
    {
      number: '3',
      icon: 'shield',
      title: 'Proposta e execução',
      description: 'Apresentamos o escopo técnico e conduzimos o projeto ou adequação.',
    },
    {
      number: '4',
      icon: 'smile',
      title: 'Entrega documentada',
      description: 'Finalização com documentação técnica organizada para a sua obra.',
    },
  ],
};

export const faqSection = {
  enabled: true,
  title: 'Dúvidas frequentes',
  subtitle: 'Esclarecimentos sobre projetos elétricos, segurança do trabalho e adequações.',
  items: [
    {
      question: 'Quais tipos de empresas vocês atendem?',
      answer:
        'Atendemos empreiteiras, construtoras e empresários da construção civil em São Paulo, especialmente na região do Brás e arredores.',
    },
    {
      question: 'Vocês realizam tanto projetos elétricos quanto segurança do trabalho?',
      answer:
        'Sim. Integramos projetos de Engenharia Elétrica, Engenharia de Segurança do Trabalho e adequações de obras em um único atendimento técnico.',
    },
    {
      question: 'Como funciona a adequação de obras em andamento?',
      answer:
        'Após o levantamento das necessidades no local ou via projeto, indicamos as correções necessárias para atender às normas técnicas vigentes.',
    },
    {
      question: 'Como solicitar uma proposta técnica?',
      answer:
        'Basta preencher o formulário nesta página ou iniciar uma conversa pelo botão de WhatsApp informando o tipo de obra e a localização.',
    },
  ],
};

export const contactSection = {
  enabled: true,
  title: 'Contato e atendimento',
  address: 'Região do Brás, São Paulo - SP (Informar endereço completo)',
  hours: 'Segunda a Sexta: 09h00 às 17h00',
  phone: '(11) 99999-9999 (Informar)',
  email: 'contato@engenharimestre.com.br (Informar)',
  mapEmbedUrl: '',
};

/* ------------------------------ 10. RODAPÉ & PRIVACIDADE ---------------- */
export const PRIVACY_CONFIG = {
  legalBasis: 'Execução de procedimentos preliminares relacionados a contrato / interesse legítimo',
  purpose: 'Contato comercial e elaboração de proposta técnica de engenharia',
  retention: 'Pelo período necessário ao atendimento comercial ou conforme solicitação de exclusão',
};

export const footerConfig = {
  cnpj: '',
  professionalReg: 'CREA-SP (Informar quando aplicável)',
  social: {
    instagram: 'https://instagram.com/engenharia-master',
    facebook: 'https://facebook.com/engenharia-master/',
    youtube: '',
    linkedin: 'https://linkedin.com/in/engenharia-master/',
  },
  privacyText:
    'Em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018), os dados informados neste formulário são coletados exclusivamente para contato comercial e elaboração de proposta técnica pela Engenharia Mestre (Engenharia Master Ltda.). Não compartilhamos dados pessoais com terceiros nem os enviamos para ferramentas de publicidade.',
};

/* ------------------------------ 11. CONVERSÃO & RASTREAMENTO ------------ */
export const floatingWhatsApp = {
  enabled: true,
  bubbleText: 'Fale com a gente',
};

export const mobileBarConfig = {
  enabled: true,
  text: 'Solicitar proposta',
};

export const tracking = {
  ga4Id: import.meta.env.VITE_GA4_ID || '',
  gtmId: import.meta.env.VITE_GTM_ID || '',
  metaPixelId: import.meta.env.VITE_META_PIXEL_ID || '',
  requireConsent: false,
};

export const SEO = {
  title: `${BRAND_NAME} — Engenharia Elétrica e Segurança do Trabalho`,
  description:
    'Projetos de Engenharia Elétrica, Engenharia de Segurança do Trabalho e Adequações de Obras em São Paulo (Brás).',
  image: HERO_IMAGE,
  canonicalUrl: '',
};

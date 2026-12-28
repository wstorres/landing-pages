/* ============================================================================
   ARQUIVO DE CONFIGURAÇÃO — ASTRA REGULARIZAÇÃO (LP FACTORY V3)
   ========================================================================== */

export const LP_ID = import.meta.env.VITE_LP_ID || 'astra-usucapiao-v1';
export const LEAD_API_URL = import.meta.env.VITE_LEAD_API_URL || '';
export const LEAD_SHEET_URL = '';
export const SHOW_DEMO_BANNER = false;

export const BRAND_NAME = 'Astra Regularização';
export const BRAND_LEGAL_NAME = 'Astra Regularização';
export const BRAND_SLOGAN = 'Responsabilidade e Compromisso São Nosso Maior Patrimônio';
export const BRAND_CITY = 'São Paulo - Capital';
export const LOGO_PATH = '/img/logo-astra-regularizacao.svg';
export const FAVICON_PATH = '/img/logo-astra-regularizacao.svg';

export const WHATSAPP_NUMBER = '5511985653852';

export const whatsapp = {
  messages: {
    header: 'Olá! Gostaria de solicitar uma análise de usucapião com a {marca}',
    schedule: 'Olá! Gostaria de agendar uma orientação sobre usucapião com a {marca}',
    floating: 'Olá! Precisa regularizar seu imóvel por usucapião em São Paulo?',
    mobileBar: 'Olá! Gostaria de falar com a {marca}',
    formSuccess:
      'Olá! Me chamo {nome} e enviei uma solicitação no site da {marca} sobre: {situacao}',
  },
};

export const theme = {
  dark: '#111827',
  primary: '#1E293B',
  accent: '#DC2626',
  accentText: '#B91C1C',
  button: '#EA580C',
  buttonHover: '#C2410C',
  text: '#0F172A',
  textMuted: '#475569',
  textOnDark: '#F8FAFC',
  cardBg: '#FFFFFF',
  lightBg: '#F8FAFC',
  border: '#CBD5E1',
  accentSoft: '#FEE2E2',
  pillBg: 'rgba(234, 88, 12, 0.16)',
  pillBorder: 'rgba(234, 88, 12, 0.45)',
  whatsapp: '#16A34A',
  whatsappHover: '#15803D',
  heroFrom: '#0F172A',
  heroVia: '#1E1B18',
  heroTo: '#450A0A',
  heroAngle: '115deg',
  overlay: '#0F172A',
  overlayOpacity: 0.15,
  heroLight: true,
  heroTitle: '#FFFFFF',
  heroSubtitle: '#E2E8F0',
  heroHighlight: '#F97316',
};

export const headerConfig = {
  showLogoText: true,
  showMenu: true,
  showWhatsAppButton: true,
  whatsAppButtonText: 'Falar com Especialista',
  menuItems: [
    { label: 'Início', id: 'inicio' },
    { label: 'Serviços', id: 'quem-somos' },
    { label: 'Como funciona', id: 'como-funciona' },
    { label: 'Dúvidas', id: 'duvidas' },
    { label: 'Contato', id: 'contato' },
  ],
};

export const announcementStrip = {
  enabled: true,
  intervalMs: 10000,
  items: [
    {
      highlightText: 'Usucapião de Imóveis em São Paulo:',
      text: 'Avaliação gratuita para comprovar sua posse',
      href: '#inicio',
      openInNewTab: false,
    },
    {
      highlightText: 'Dossiê Técnico de Posse:',
      text: 'Planta, memorial descritivo, ata notarial e provas organizadas',
      href: '#inicio',
      openInNewTab: false,
    },
    {
      highlightText: 'Imóvel sem escritura ou de gaveta:',
      text: 'Veja como colocar o imóvel no seu nome',
      href: '#inicio',
      openInNewTab: false,
    },
  ],
  highlightText: 'Usucapião de Imóveis em São Paulo:',
  text: 'Avaliação gratuita para comprovar sua posse',
  href: '#inicio',
  openInNewTab: false,
  ariaLabel: 'Usucapião de Imóveis em São Paulo',
};

export const HERO_IMAGE = '/img/hero-usucapiao-dossie.png';
export const HERO_BG_IMAGE = '/img/hero-usucapiao-dossie.png';
export const overlayColor = theme.overlay;
export const overlayOpacity = theme.overlayOpacity;

export const HERO_TITLE = {
  line1: 'Precisa provar sua posse e',
  line2: 'não tem documento da casa?',
};

export const HERO_BADGE = `${BRAND_NAME} · Usucapião em ${BRAND_CITY}`;

export const HERO_ROTATING_STYLE = {
  color: '#2E9E6B',
  fontSize: '1.125rem',
  textShadow: '0 2px 6px rgba(0, 0, 0, 0.55)',
};

export const HERO_ROTATING_PHRASES = [
  'Mora no imóvel há anos, mas ele ainda não tem escritura ou matrícula no seu nome',
  'Imóvel de gaveta ou sem planta e memorial descritivo aprovado',
  'Montamos seu Dossiê de Posse completo para pedido de usucapião',
  'Atendimento especializado para imóveis urbanos e rurais em São Paulo',
];

export const HERO_SUBTITLE =
  'Levantamos todas as provas e criamos um dossiê técnico completo para seu usucapião';

export const HERO_TRUST_BADGES = [
  'Planta e memorial descritivo',
  'Ata notarial e provas de moradia',
  'Contas pagas e linha do tempo organizada',
  'Documentação comprobatória com justificativa dentro da lei',
];

export const TRUST_BAR_ITEMS = [
  { icon: 'shield', text: 'Segurança jurídica' },
  { icon: 'clipboard', text: 'Auditoria documental' },
  { icon: 'clock', text: 'Agilidade nos processos' },
  { icon: 'heart', text: 'Atendimento transparente' },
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
  title: 'Solicite sua análise gratuita',
  subtitle: 'Preencha em 30 segundos. Retornamos pelo WhatsApp',
  submitText: 'Solicitar análise do meu imóvel',
  securityNote: 'Seus dados são protegidos conforme a LGPD',
  requireConsent: false,
  consentText: 'Concordo com o tratamento dos meus dados para retorno',
  fields: [
    {
      name: 'nome',
      label: 'Seu nome completo',
      type: 'text',
      required: true,
      placeholder: 'Ex.: Carlos Eduardo Silva',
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
      label: 'Qual a situação do imóvel?',
      type: 'select',
      required: true,
      placeholder: 'Selecione uma opção',
      enabled: true,
      options: [
        'Lei da Anistia / Construção não averbada',
        'Habite-se e correção de área construída',
        'Imóvel de gaveta / Sem escritura / Usucapião',
        'Desdobro, remembramento ou averbação matricular',
        'Multas de IPTU, embargos ou inventário travado',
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
  type: 'centralApi' as 'whatsapp' | 'centralApi',
  apiUrl: LEAD_API_URL,
};

export const aboutSection = {
  enabled: true,
  eyebrow: 'Dossiê Técnico de Posse',
  teamBadge: 'Documentação completa para usucapião',
  image: '/img/hero-usucapiao-dossie.png',
  imageAlt: 'Pasta documental com planta e documentos sobre mesa com casa ao fundo',
  title: 'Problemas que resolvemos',
  highlightsTitle: 'Especialidades em Usucapião',
  subtitle: 'Elaboração do dossiê técnico completo para comprovar sua posse e dar entrada no usucapião',
  description:
    'A Astra Regularização organiza todas as provas documentais e técnicas exigidas pela lei para quem mora ou possui um imóvel sem escritura em São Paulo, entregando um Dossiê de Posse pronto para o processo de usucapião',
  bullets: [
    'Organização da linha do tempo da posse e provas de moradia',
    'Elaboração de planta e memorial descritivo com responsável técnico',
    'Reunião de contas de consumo, IPTU e declarações de vizinhos',
    'Dossiê técnico e documental pronto para ata notarial e protocolo',
  ],
  stats: [] as { value: string; label: string }[],
  highlights: [
    {
      title: 'Dossiê de Posse Completo',
      description: 'Levantamento e organização cronológica de todas as provas exigidas para comprovar o tempo de posse',
    },
    {
      title: 'Planta e Memorial Descritivo',
      description: 'Levantamento técnico do imóvel com planta, medidas e memorial assinados por profissional habilitado',
    },
    {
      title: 'Ata Notarial e Provas de Moradia',
      description: 'Preparação de contas pagas, carnês de IPTU, fotos e declarações de vizinhos para a ata notarial',
    },
    {
      title: 'Usucapião Extrajudicial e Judicial',
      description: 'Estruturação documental com justificativa dentro da lei para dar entrada no cartório ou na Justiça',
    },
  ],
};

export const specialtiesSection = {
  enabled: true,
  title: 'Especialidades em Usucapião',
  items: [
    {
      title: 'Dossiê de Posse Completo',
      description: 'Levantamento e organização cronológica de todas as provas exigidas para comprovar o tempo de posse',
    },
    {
      title: 'Planta e Memorial Descritivo',
      description: 'Levantamento técnico do imóvel com planta, medidas e memorial assinados por profissional habilitado',
    },
    {
      title: 'Ata Notarial e Provas de Moradia',
      description: 'Preparação de contas pagas, carnês de IPTU, fotos e declarações de vizinhos para a ata notarial',
    },
    {
      title: 'Usucapião Extrajudicial e Judicial',
      description: 'Estruturação documental com justificativa dentro da lei para dar entrada no cartório ou na Justiça',
    },
  ],
};

export const finalCtaSection = {
  enabled: true,
  title: 'Quer montar seu Dossiê Técnico de Usucapião?',
  subtitle:
    'Envie a situação da sua posse para nossa equipe avaliar os documentos que você já tem e montar o dossiê completo',
  primaryButtonText: 'Faça uma avaliação gratuita',
  whatsappButtonText: 'Falar no WhatsApp',
};

export const howItWorksSection = {
  enabled: true,
  title: 'Como funciona a criação do Dossiê de Usucapião',
  subtitle: 'Passo a passo para reunir as provas da sua posse e dar entrada no processo',
  steps: [
    {
      number: '1',
      icon: 'clipboard',
      title: 'Envio dos dados da posse',
      description: 'Você informa há quanto tempo está no imóvel e quais documentos possui',
    },
    {
      number: '2',
      icon: 'scan',
      title: 'Levantamento de provas',
      description: 'Reunimos contas de consumo, IPTU, contratos de gaveta e linha do tempo',
    },
    {
      number: '3',
      icon: 'shield',
      title: 'Planta e memorial técnico',
      description: 'Elaboramos a planta, o memorial descritivo e a justificativa dentro da lei',
    },
    {
      number: '4',
      icon: 'smile',
      title: 'Dossiê pronto para usucapião',
      description: 'Você recebe o dossiê técnico completo para ata notarial e protocolo do usucapião',
    },
  ],
};

export const faqSection = {
  enabled: true,
  title: 'Dúvidas sobre o Dossiê de Usucapião',
  subtitle: 'Respostas diretas sobre a construção do dossiê técnico comprobatório de posse',
  items: [
    {
      question: 'O que é o Dossiê Técnico de Posse para Usucapião?',
      answer:
        'É o conjunto organizado de provas documentais e técnicas (planta, memorial descritivo, linha do tempo, contas e declarações) que comprova sua posse contínua para dar entrada no usucapião',
    },
    {
      question: 'Não tenho escritura nem contrato registrado. Posso montar o dossiê?',
      answer:
        'Sim. O dossiê reúne provas alternativas admitidas em lei, como contas de água, luz, IPTU, fotos antigas, correspondências e declarações de vizinhos',
    },
    {
      question: 'A planta e o memorial descritivo já vão no dossiê?',
      answer:
        'Sim. O levantamento técnico com planta do imóvel, medidas reais e memorial descritivo assinado por responsável técnico faz parte da estrutura do dossiê',
    },
    {
      question: 'Para que serve a ata notarial na construção do dossiê?',
      answer:
        'A ata notarial é o documento lavrado em cartório que atesta a posse e o tempo de moradia com base nas provas organizadas no seu dossiê',
    },
    {
      question: 'Quais contas e comprovantes ajudam a provar a posse?',
      answer:
        'Contas de consumo (água, luz, telefone, internet), carnês de IPTU, notas fiscais de reforma, correspondências bancárias e comprovantes de residência em seu nome',
    },
    {
      question: 'O dossiê serve para usucapião extrajudicial em cartório e judicial?',
      answer:
        'Sim. Estruturamos o dossiê com justificativa técnica e documental dentro da lei para atender tanto o pedido em cartório quanto o processo judicial',
    },
    {
      question: 'E se eu não tiver todos os documentos organizados ainda?',
      answer:
        'Nossa equipe orienta exatamente o que buscar e organiza tudo em uma linha do tempo clara, identificando eventuais lacunas antes do protocolo',
    },
    {
      question: 'Como faço para avaliar meu caso e iniciar meu dossiê?',
      answer:
        'Basta preencher o formulário ou chamar no WhatsApp para uma avaliação gratuita da sua documentação atual',
    },
  ],
};

export const contactSection = {
  enabled: true,
  title: 'Contato e atendimento',
  address: 'São Paulo - Capital (Atendimento presencial e digital)',
  hours: 'Segunda a Sexta: 09:00h às 18:00h',
  phone: '(11) 98565-3852',
  email: '',
  mapEmbedUrl: '',
};

export const PRIVACY_CONFIG = {
  legalBasis: 'Execução de procedimentos preliminares relacionados a contrato de prestação de serviços',
  purpose: 'Análise preliminar e contato comercial sobre usucapião de imóveis pela Astra Regularização',
  retention: 'Pelo período necessário ao atendimento ou conforme solicitação de exclusão do titular',
};

export const footerConfig = {
  cnpj: '',
  professionalReg: '',
  social: {
    instagram: '',
    facebook: '',
    youtube: '',
    linkedin: '',
    Linketree: '',
  },
  privacyText:
    'Em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018), os dados informados neste formulário são utilizados exclusivamente para análise preliminar e contato comercial pela Astra Regularização',
};

export const floatingWhatsApp = {
  enabled: true,
  bubbleText: 'Fale com um especialista',
};

export const mobileBarConfig = {
  enabled: true,
  text: 'Solicitar análise',
};

export const tracking = {
  ga4Id: import.meta.env.VITE_GA4_ID || '',
  gtmId: import.meta.env.VITE_GTM_ID || '',
  googleAdsId: import.meta.env.VITE_GADS_ID || '',
  googleAdsConversionLabel: import.meta.env.VITE_GADS_CONVERSION_LABEL || '',
  metaPixelId: import.meta.env.VITE_META_PIXEL_ID || '0000000000000000',
  requireConsent: false,
  enableRemarketing: true,
  enableCookieBanner: true,
  cookieBannerText:
    'Utilizamos cookies para melhorar sua experiência e medir o desempenho desta página',
  cookiesPolicyUrl: '/privacidade',
};

export interface RecomendacaoItem {
  nome: string;
  texto: string;
  nota?: number;
  data?: string;
  origem?: string;
}

export const recomendacoes = {
  enabled: false,
  titulo: 'Recomendações',
  rotulo: 'Avaliações de clientes',
  porVista: 3,
  maxItens: 6,
  fonte: 'manual' as 'manual' | 'google',
  itens: [] as RecomendacaoItem[],
};

export const SEO = {
  title: `${BRAND_NAME} — Usucapião e Dossiê de Posse em São Paulo`,
  description:
    'Precisa provar sua posse e não tem documento da casa? Levantamos todas as provas e criamos um dossiê técnico completo para seu usucapião em São Paulo',
  image: HERO_IMAGE,
  canonicalUrl: '',
};

export interface AuthorityNumberItem {
  value: string;
  label: string;
  detail?: string;
  icon?: 'shield' | 'users' | 'star';
}

export interface AuthorityTeamMember {
  name: string;
  role: string;
  summary: string;
  registration?: string;
  photo?: string;
  partner?: boolean;
}

export interface AuthorityTestimonial {
  name: string;
  text: string;
  link?: string;
}

export const authorityConfig = {
  badge: 'Autoridade & Resultados Comprovados',
  title: 'Experiência e segurança jurídica para o seu patrimônio',
  subtitle:
    'Atuação técnica especializada em regularização imobiliária urbana e rural em São Paulo, com foco em agilidade e conformidade legal.',
  numbers: [
    {
      value: '+5',
      label: 'Anos de experiência',
      detail: 'Atuação dedicada em São Paulo - Capital',
      icon: 'shield',
    },
    {
      value: '+500',
      label: 'Clientes atendidos',
      detail: 'Imóveis urbanos e rurais regularizados',
      icon: 'users',
    },
    {
      value: '4.9',
      label: 'Nota de satisfação',
      detail: 'Avaliação média dos clientes atendidos',
      icon: 'star',
    },
  ] as AuthorityNumberItem[],
  team: [] as AuthorityTeamMember[],
  testimonials: [] as AuthorityTestimonial[],
  resolvedCases: [] as string[],
  clientLogos: [] as string[],
  transparency: {
    incluso: '',
    naoIncluso: '',
    acompanhamento: '',
    contrato: '',
    protecaoDeDados: '',
  },
};

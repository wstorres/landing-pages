/* ============================================================================
   ARQUIVO DE CONFIGURAÇÃO — A1 REGULARIZAÇÃO DE IMÓVEIS (LP FACTORY V3)
   ========================================================================== */

export const LP_ID = import.meta.env.VITE_LP_ID || 'template-reg-v2';
export const LEAD_API_URL = import.meta.env.VITE_LEAD_API_URL || '';
export const LEAD_SHEET_URL =
  'https://script.google.com/macros/s/AKfycbxAKhdzh5qlznr88ku0fi_i1GgxzGJaKntb6RR2yMOQjc6C6q5J6vjhvrfuDI4au52mjA/exec';
export const SHOW_DEMO_BANNER = false;

export const BRAND_NAME = 'A1 Regularização de Imóveis';
export const BRAND_LEGAL_NAME = 'A1 Regularização de Imóveis Ltda';
export const BRAND_SLOGAN = 'Responsabilidade e Respeito São Nosso Maior Patrimônio';
export const BRAND_CITY = 'São Paulo - Capital';
export const LOGO_PATH = '/img/logo-a1-regularizacao.svg';
export const FAVICON_PATH = '/img/logo-a1-regularizacao.svg';

export const WHATSAPP_NUMBER = '5511985653852';

export const whatsapp = {
  messages: {
    header: 'Olá! Gostaria de solicitar uma análise de regularização com a {marca}',
    schedule: 'Olá! Gostaria de agendar uma auditoria imobiliária com a {marca}',
    floating: 'Olá! Precisa regularizar um imóvel urbano ou rural em São Paulo?',
    mobileBar: 'Olá! Gostaria de falar com a {marca}',
    formSuccess:
      'Olá! Me chamo {nome} e enviei uma solicitação no site da {marca} sobre: {situacao}',
  },
};

export const theme = {
  dark: '#0A224E',
  primary: '#0F2D6B',
  accent: '#38BDF8',
  accentText: '#0369A1',
  button: '#16A34A',
  buttonHover: '#15803D',
  text: '#0F172A',
  textMuted: '#475569',
  textOnDark: '#F8FAFC',
  cardBg: '#FFFFFF',
  lightBg: '#F1F5F9',
  border: '#CBD5E1',
  accentSoft: '#E0F2FE',
  pillBg: 'rgba(56, 189, 248, 0.14)',
  pillBorder: 'rgba(56, 189, 248, 0.38)',
  whatsapp: '#16A34A',
  whatsappHover: '#15803D',
  heroFrom: '#071739',
  heroVia: '#0A224E',
  heroTo: '#0F2D6B',
  heroAngle: '115deg',
  overlay: '#071739ff',
  overlayOpacity: 0.50,
  heroLight: true,
  heroTitle: '#FFFFFF',
  heroSubtitle: '#E2E8F0',
  heroHighlight: '#38BDF8',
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
      highlightText: 'Anistia de Imóveis em São Paulo até 31/Dez/26:',
      text: 'Veja se seu imóvel se enquadra',
      href: 'https://qualifica-leads.upndata.workers.dev/',
      openInNewTab: true,
    },
    {
      highlightText: 'Regularização e Averbação:',
      text: 'Evite multas e valorize seu patrimônio',
      href: 'https://qualifica-leads.upndata.workers.dev/',
      openInNewTab: true,
    },
    {
      highlightText: 'Habite-se e Aprovação na Prefeitura:',
      text: 'Análise técnica completa para seu imóvel',
      href: 'https://qualifica-leads.upndata.workers.dev/',
      openInNewTab: true,
    },

    {
      highlightText: 'Como Funciona Lei da Anistia em São Paulo:',
      text: 'Consule nossos especialistas',
      href: 'https://qualifica-leads.upndata.workers.dev/',
      openInNewTab: true,
    },

    {
      highlightText: 'Habite-se e Aprovação na Prefeitura:',
      text: 'Calculamos a taxa e o que mais entra na conta',
      href: 'https://qualifica-leads.upndata.workers.dev/',
      openInNewTab: true,
    },






  ],
  highlightText: 'Anistia de Imóveis em São Paulo:',
  text: 'Veja se seu imóvel se enquadra',
  // Substitua pela URL publicada do projeto qualifica-leads na Cloudflare Pages
  href: 'https://qualifica-leads.upndata.workers.dev/',
  openInNewTab: true,
  ariaLabel: 'Anistia de Imóveis em São Paulo',
};

export const HERO_IMAGE =
  'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1067&fit=crop';
export const HERO_BG_IMAGE = '/img/hero-bg-regularizacao.jpg';
export const overlayColor = theme.overlay;
export const overlayOpacity = theme.overlayOpacity;

export const HERO_TITLE = {
  line1: 'Regularização de Imóveis',
  line2: 'em São Paulo - Capital',
};

export const HERO_BADGE = `${BRAND_NAME} · ${BRAND_CITY}`;

export const HERO_ROTATING_STYLE = {
  color: '#38BDF8',
  fontSize: '1.125rem',
  textShadow: '0 2px 6px rgba(0, 0, 0, 0.55)',
};

export const HERO_ROTATING_PHRASES = [
  'Imóvel sem escritura, de gaveta ou com construção não averbada',
  'Precisa de Habite-se, Lei da Anistia ou Usucapião em São Paulo',
  'Enfrenta cobrança retroativa de IPTU, embargos ou interdições de obra',
  'Imóvel travado em inventário, partilha ou sem acesso a financiamento',
  'Atendimento para imóveis urbanos e rurais em São Paulo - Capital',
];

export const HERO_SUBTITLE =
  'Auditoria e regularização completa para imóveis urbanos e rurais: Habite-se, Lei da Anistia, Usucapião, averbação e desdobro com segurança jurídica';

export const HERO_TRUST_BADGES = [
  'Segurança jurídica na compra e venda',
  'Liberação para financiamento bancário',
  'Análise técnica e documental completa',
  'Saiba o caminho antes de gastar',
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
  eyebrow: 'Quem cuida do seu patrimônio',
  teamBadge: 'Auditoria técnica e jurídica',
  image:
    'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop',
  imageAlt: 'Equipe técnica de auditoria e regularização de imóveis em São Paulo',
  title: 'Problemas que resolvemos',
  highlightsTitle: 'Nossas Especialidades',
  subtitle: 'Atuação técnica e jurídica para destravar e valorizar seu patrimônio',
  description:
    'A A1 Regularização de Imóveis realiza auditoria completa e conduz todo o processo de regularização de imóveis urbanos e rurais em São Paulo - Capital, eliminando riscos de multas, embargos e bloqueios em financiamentos',
  bullets: [
    'Auditoria completa de matrícula, IPTU e planta',
    'Atendimento para imóveis urbanos e rurais em São Paulo - Capital',
    'Linguagem clara e transparente em cada etapa',
    'Acompanhamento técnico do início à averbação final',
  ],
  stats: [] as { value: string; label: string }[],
  highlights: [
    {
      title: 'Habite-se e Lei da Anistia',
      description: 'Regularização de construções não averbadas, correção de área construída e emissão de Habite-se',
    },
    {
      title: 'Escritura, Usucapião e Matrícula',
      description: 'Solução para imóveis de gaveta, proprietário anterior na matrícula, inventários travados e averbação',
    },
    {
      title: 'Desdobro, IPTU e Embargos',
      description: 'Desdobro e remembramento de lotes, defesa contra cobrança retroativa de IPTU e interdições de obra',
    },
    {
      title: 'Inventários, CND de Obra e Averbações',
      description: 'Regularização documental para imóveis em inventário, emissão de CND de obra e averbação definitiva na matrícula',
    },
  ],
};

export const specialtiesSection = {
  enabled: true,
  title: 'Nossas Especialidades',
  items: [
    {
      title: 'Habite-se e Lei da Anistia',
      description: 'Regularização de construções não averbadas, correção de área construída e emissão de Habite-se',
    },
    {
      title: 'Escritura, Usucapião e Matrícula',
      description: 'Solução para imóveis de gaveta, proprietário anterior na matrícula, inventários travados e averbação',
    },
    {
      title: 'Desdobro, IPTU e Embargos',
      description: 'Desdobro e remembramento de lotes, defesa contra cobrança retroativa de IPTU e interdições de obra',
    },
    {
      title: 'Inventários, CND de Obra e Averbações',
      description: 'Regularização documental para imóveis em inventário, emissão de CND de obra e averbação definitiva na matrícula',
    },
  ],
};

export const finalCtaSection = {
  enabled: true,
  title: 'Precisa regularizar seu imóvel em São Paulo?',
  subtitle:
    'Conte a situação do seu imóvel para nossa equipe realizar uma análise preliminar e indicar o melhor caminho',
  primaryButtonText: 'Solicitar análise do meu imóvel',
  whatsappButtonText: 'Falar no WhatsApp',
};

export const howItWorksSection = {
  enabled: true,
  title: 'Como funciona a regularização',
  subtitle: 'Passo a passo transparente para deixar seu imóvel em dia',
  steps: [
    {
      number: '1',
      icon: 'clipboard',
      title: 'Envio dos dados',
      description: 'Você informa a situação do imóvel pelo formulário ou WhatsApp',
    },
    {
      number: '2',
      icon: 'scan',
      title: 'Auditoria técnica',
      description: 'Analisamos matrícula, IPTU, planta e exigências da prefeitura',
    },
    {
      number: '3',
      icon: 'shield',
      title: 'Plano de regularização',
      description: 'Apresentamos o caminho jurídico e técnico com prazos e etapas claras',
    },
    {
      number: '4',
      icon: 'smile',
      title: 'Imóvel regularizado',
      description: 'Documentação averbada, pronta para venda, inventário ou financiamento',
    },
  ],
};

export const faqSection = {
  enabled: true,
  title: 'Dúvidas frequentes',
  subtitle: 'Respostas diretas sobre regularização de imóveis em São Paulo',
  items: [
    {
      question: 'Quais tipos de imóveis vocês regularizam?',
      answer:
        'Atendemos proprietários de imóveis urbanos e rurais em geral em São Paulo - Capital, incluindo casas, apartamentos, galpões, comércios e terrenos',
    },
    {
      question: 'Meu imóvel é de gaveta ou ainda está no nome do antigo dono. Tem solução?',
      answer:
        'Sim. Avaliamos a cadeia de documentos para definir o melhor caminho, como escritura definitiva, adjudicação compulsória ou usucapião',
    },
    {
      question: 'Posso financiar ou vender um imóvel com construção não averbada?',
      answer:
        'Bancos exigem a matrícula atualizada com a área construída averbada e o Habite-se. Regularizar o imóvel destrava o financiamento e evita desvalorização na venda',
    },
    {
      question: 'Como funciona a Lei da Anistia em São Paulo?',
      answer:
        'Ela permite regularizar edificações que estejam em desacordo com regras urbanísticas ou sem alvará, desde que atendam aos critérios técnicos da legislação municipal',
    },
    {
      question: 'Quanto tempo leva o processo de regularização?',
      answer:
        'O prazo varia conforme a complexidade do caso e o órgão envolvido (Prefeitura, Cartório ou Receita Federal). Após a auditoria inicial, apresentamos um cronograma estimado com cada etapa',
    },
    {
      question: 'Quais documentos são necessários para iniciar a auditoria?',
      answer:
        'Para a análise preliminar, normalmente solicitamos a matrícula atualizada do imóvel (ou contrato de compra e venda), o carnê de IPTU e, se houver, a planta ou projeto aprovado',
    },
    {
      question: 'Vocês atendem imóveis comerciais e galpões além de residenciais?',
      answer:
        'Sim. Regularizamos imóveis residenciais, comerciais, galpões, terrenos e áreas rurais, adequando a documentação às exigências da Prefeitura e do Cartório de Registro de Imóveis',
    },
    {
      question: 'Como funciona o acompanhamento do processo na Prefeitura e no Cartório?',
      answer:
        'Nossa equipe técnica e jurídica cuida de todo o protocolo, acompanhamento de prazos e atendimento a eventuais exigências, mantendo você informado em cada fase até a entrega da documentação final',
    },
  ],
};

export const contactSection = {
  enabled: true,
  title: 'Contato e atendimento',
  address: 'São Paulo - Capital (Atendimento presencial e digital)',
  hours: 'Segunda a Sexta: 09:00h às 18:00h',
  phone: '(11) 98565-3852',
  email: 'atendimento@a1-regulariza.com.br',
  mapEmbedUrl: '',
};

export const PRIVACY_CONFIG = {
  legalBasis: 'Execução de procedimentos preliminares relacionados a contrato de prestação de serviços',
  purpose: 'Auditoria preliminar e contato comercial sobre regularização de imóveis pela A1 Regularização de Imóveis',
  retention: 'Pelo período necessário ao atendimento ou conforme solicitação de exclusão do titular',
};

export const footerConfig = {
  cnpj: '64.789.520-0001/54',
  professionalReg: '',
  social: {
    instagram: 'https://instagram.com/a1regulariza/',
    facebook: 'https://facebock.com/a1regulariza/',
    youtube: '',
    linkedin: 'https://linkedin/in/a1regulariza/',
    Linketree: '',
  },
  privacyText:
    'Em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018), os dados informados neste formulário são utilizados exclusivamente para análise preliminar e contato comercial pela A1 Regularização de Imóveis',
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
  title: `${BRAND_NAME} — Auditoria e Regularização de Imóveis em São Paulo`,
  description:
    'Auditoria e regularização de imóveis urbanos e rurais em São Paulo - Capital. Habite-se, Lei da Anistia, Usucapião, averbação e escritura',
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

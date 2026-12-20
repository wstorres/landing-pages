/* ============================================================================
   ARQUIVO DE CONFIGURAÇÃO — ENGENHARIA CIVIL MASTER (LP FACTORY V3)
   ========================================================================== */

export const LP_ID = import.meta.env.VITE_LP_ID || 'engenharia-civil-master-zs';
export const LEAD_API_URL = import.meta.env.VITE_LEAD_API_URL || '';

export const BRAND_NAME = 'Engenharia Civil Master';
export const BRAND_LEGAL_NAME = 'Engenharia Civil Master (Informar Razão Social)';
export const BRAND_SLOGAN = 'Projetos Inovadores para a vida';
export const BRAND_CITY = 'São Paulo · Zona Sul';
export const LOGO_PATH = '/img/logo-engenharia-civil-master.svg';
export const FAVICON_PATH = '/img/logo-engenharia-civil-master.svg';

export const WHATSAPP_NUMBER = '';

export const whatsapp = {
  messages: {
    header: 'Olá! Gostaria de solicitar um orçamento de projeto de engenharia civil com a {marca}',
    schedule: 'Olá! Gostaria de agendar uma reunião técnica com a {marca}',
    floating: 'Olá! Precisa de um projeto de engenharia civil para sua obra ou incorporação?',
    mobileBar: 'Olá! Gostaria de falar com um engenheiro da {marca}',
    formSuccess:
      'Olá! Me chamo {nome}. Enviei uma solicitação no site da {marca} sobre: {situacao}',
  },
};



export const theme = {
  dark: '#0F172A',        // Fundo principal escuro (Header, Hero, Footer)
  primary: '#1E293B',     // Superfície escura secundária (TrustBar, Contato)
  accent: '#F59E0B',      // Destaque principal (âmbar técnico)
  accentText: '#B45309',  // Destaque em fundo claro (contraste AA)
  button: '#D97706',      // Botão primário
  buttonHover: '#B45309', // Hover do botão primário
  text: '#1E293B',        // Texto principal
  cardBg: '#FFFFFF',      // Fundo dos cards
  lightBg: '#F8FAFC',     // Fundo claro alternado (Quem somos, FAQ)



  



};

export const headerConfig = {
  showLogoText: true,
  showMenu: true,
  showWhatsAppButton: true,
  whatsAppButtonText: 'Falar com engenheiro',
  menuItems: [
    { label: 'Início', id: 'inicio' },
    { label: 'Quem somos', id: 'quem-somos' },
    { label: 'Como funciona', id: 'como-funciona' },
    { label: 'Dúvidas', id: 'duvidas' },
    { label: 'Contato', id: 'contato' },
  ],
};

export const HERO_IMAGE =
  'https://images.pexels.com/photos/159306/construction-site-build-construction-work-159306.jpeg?auto=compress&cs=tinysrgb&w=2400&h=1350&fit=crop';
export const overlayColor = '#0F172A';
export const overlayOpacity = 0.15;
export const heroGradient = {
  enabled: true,
  direction: 'to right',
  from: 'rgba(15, 23, 42, 0.92)',
  via: 'rgba(15, 23, 42, 0.55)',
  to: 'rgba(15, 23, 42, 0.10)',
};

export const HERO_TITLE = {
  line1: 'Engenharia Civil ',
  line2: 'Para Obras em SP',
};

export const HERO_BADGE = `${BRAND_NAME} · ${BRAND_CITY}`;

export const HERO_ROTATING_STYLE = {
  color: '#ffffffff',
  fontSize: '1.5rem',
  textShadow: '0 2px 9px rgba(0, 0, 0, 0.90)',
};

export const HERO_ROTATING_PHRASES = [
  'Projetos estruturais, hidráulicos e elétricos com foco em viabilidade e segurança',
  'Soluções completas para construtoras, incorporadoras e proprietários de imóveis',
  'Planejamento de engenharia alinhado às normas técnicas e prazos da construção civil',
  'Atendimento dedicado na Zona Sul de São Paulo e região',
  'Solicite uma análise preliminar do seu terreno ou empreendimento',
];

export const HERO_SUBTITLE =
  'Projetos de engenharia civil para construtores, incorporadores e proprietários de imóveis na Zona Sul de São Paulo';

export const HERO_TRUST_BADGES = [
  'Atendimento técnico personalizado',
  'Viabilidade e segurança estrutural',
  'Atuação na Zona Sul de São Paulo',
];

export const TRUST_BAR_ITEMS = [
  { icon: 'clock', text: 'Atendimento ágil e técnico' },
  { icon: 'clipboard', text: 'Estudo de viabilidade' },
  { icon: 'shield', text: 'Projetos conforme normas' },
  { icon: 'heart', text: 'Projetos inovadores' },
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
  version: '1.0',
  title: 'Solicite um orçamento de projeto',
  subtitle: 'Preencha em 30 segundos e retornamos pelo WhatsApp',
  submitText: 'Solicitar análise do projeto',
  securityNote: 'Seus dados são tratados com sigilo e conforme a LGPD',
  requireConsent: false,
  consentText: 'Concordo com o tratamento dos meus dados para retorno',
  fields: [
    {
      name: 'nome',
      label: 'Seu nome completo',
      type: 'text',
      required: true,
      placeholder: 'Ex.: Carlos Almeida',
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
      label: 'Tipo de projeto',
      type: 'select',
      required: true,
      placeholder: 'Selecione uma opção',
      enabled: true,
      options: [
        'Projeto Estrutural para Construtora / Incorporadora',
        'Projeto Residencial (Casa / Sobrado)',
        'Projetos Complementares (Hidráulico / Elétrico)',
        'Laudo Técnico, Reforma e Regularização',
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
  image:
    'https://images.pexels.com/photos/3862130/pexels-photo-3862130.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop',
  imageAlt: 'Projeto de engenharia civil desenvolvido pela Engenharia Civil Master em São Paulo',
  title: 'Quem somos',
  highlightsTitle: 'Nossas Especialidades',
  subtitle: 'Projetos inovadores para a vida e eficiência para a construção civil',
  description:
    'A Engenharia Civil Master atua na Zona Sul de São Paulo desenvolvendo projetos de engenharia civil para construtores, incorporadores e proprietários de imóveis que buscam precisão técnica, economia na obra e conformidade com as normas',
  highlights: [
    {
      title: 'Incorporação e Construtoras',
      description: 'Projetos estruturais, compatibilização e soluções executivas otimizadas para obra',
    },
    {
      title: 'Engenharia Residencial',
      description: 'Projetos completos para casas e sobrados com segurança e controle de custos',
    },
    {
      title: 'Laudos e Regularização',
      description: 'Vistorias, laudos técnicos e regularização de imóveis residenciais e comerciais',
    },
  ],
};

export const howItWorksSection = {
  enabled: true,
  title: 'Como funciona o atendimento',
  subtitle: 'Etapas claras para transformar seu terreno ou imóvel em uma obra segura',
  steps: [
    {
      number: '1',
      icon: 'clipboard',
      title: 'Briefing inicial',
      description: 'Entendemos o perfil do terreno, objetivos da obra e prazos pelo formulário ou WhatsApp',
    },
    {
      number: '2',
      icon: 'scan',
      title: 'Análise técnica',
      description: 'Avaliamos parâmetros estruturais, normas da ABNT e viabilidade construtiva',
    },
    {
      number: '3',
      icon: 'shield',
      title: 'Desenvolvimento do projeto',
      description: 'Elaboramos os projetos estruturais e complementares com foco em eficiência',
    },
    {
      number: '4',
      icon: 'smile',
      title: 'Entrega executiva',
      description: 'Documentação detalhada para execução segura e econômica no canteiro de obras',
    },
  ],
};

export const faqSection = {
  enabled: true,
  title: 'Dúvidas frequentes',
  subtitle: 'Esclarecimentos sobre contratação e desenvolvimento de projetos de engenharia civil',
  items: [
    {
      question: 'Vocês atendem tanto construtoras quanto proprietários de imóveis?',
      answer:
        'Sim, desenvolvemos projetos para incorporadoras e construtoras da construção civil, além de projetos residenciais e laudos para proprietários',
    },
    {
      question: 'O que é necessário para iniciar um projeto de engenharia?',
      answer:
        'Informações básicas do terreno ou imóvel (endereço, metragem ou projeto arquitetônico) e o objetivo da construção ou reforma',
    },
    {
      question: 'Qual a região de atendimento presencial?',
      answer:
        'Atuamos presencialmente na Zona Sul de São Paulo e região, com reuniões de alinhamento também em formato digital',
    },
  ],
};

export const contactSection = {
  enabled: true,
  title: 'Contato e localização',
  address: 'São Paulo - Zona Sul (Informar endereço completo)',
  hours: 'Segunda a Sexta: 09:00h às 18:00h (Informar)',
  phone: '(Informar telefone)',
  email: '(Informar e-mail)',
  mapEmbedUrl: '',
};

export const PRIVACY_CONFIG = {
  legalBasis: 'Execução de procedimentos preliminares relacionados a orçamento e projeto de engenharia civil',
  purpose: 'Contato comercial, análise preliminar e retorno pela Engenharia Civil Master',
  retention: 'Pelo período necessário ao atendimento ou conforme solicitação de exclusão',
};

export const footerConfig = {
  cnpj: '',
  professionalReg: 'CREA/SP (Informar quando aplicável)',
  social: {
    instagram: '',
    facebook: '',
    youtube: '',
    linkedin: '',
  },
  privacyText:
    'Em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018), os dados informados neste formulário são utilizados exclusivamente para contato e elaboração de orçamento pela Engenharia Civil Master',
};

export const floatingWhatsApp = {
  enabled: true,
  bubbleText: 'Fale com a gente',
};

export const mobileBarConfig = {
  enabled: true,
  text: 'Falar com engenheiro',
};

export const tracking = {
  enableCookieBanner: true,
  requireConsent: true,
  enableRemarketing: true,
  cookieBannerText: 'Usamos cookies para melhorar sua experiência e medir campanhas',
  cookiesPolicyUrl: '/privacidade',
  ga4Id: import.meta.env.VITE_GA4_ID || '',
  gtmId: import.meta.env.VITE_GTM_ID || '',
  googleAdsId: import.meta.env.VITE_GADS_ID || '',
  googleAdsConversionLabel: import.meta.env.VITE_GADS_CONVERSION_LABEL || '',
  metaPixelId: import.meta.env.VITE_META_PIXEL_ID || '',
};

export const SEO = {
  title: 'Engenharia Civil Master | Projetos em São Paulo Zona Sul',
  description:
    'Projetos de engenharia civil para construtores, incorporadores e proprietários na Zona Sul de São Paulo. Solicite análise e orçamento',
  keywords:
    'engenharia civil zona sul são paulo, projetos estruturais para construtores, engenharia para incorporadoras, engenheiro civil são paulo',
  image: HERO_IMAGE,
  canonicalUrl: '',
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
      texto: '[Cole aqui o depoimento real do cliente 1, com até 5 linhas]',
      nota: 5,
      data: '2026-06',
      origem: 'Manual',
    },
    {
      nome: '[Nome do cliente 2]',
      texto: '[Cole aqui o depoimento real do cliente 2, com até 5 linhas]',
      nota: 5,
      data: '2026-05',
      origem: 'Manual',
    },
    {
      nome: '[Nome do cliente 3]',
      texto: '[Cole aqui o depoimento real do cliente 3, com até 5 linhas]',
      nota: 5,
      data: '2026-04',
      origem: 'Manual',
    },
  ] as RecomendacaoItem[],
};

/* ============================================================================
   ARQUIVO DE CONFIGURAÇÃO — ARQUITETURA SOLUT (LP FACTORY V3)
   ========================================================================== */

export const LP_ID = import.meta.env.VITE_LP_ID || 'arquitetura-solut-zn';
export const LEAD_API_URL = import.meta.env.VITE_LEAD_API_URL || '';

export const BRAND_NAME = 'Arquitetura Solut';
export const BRAND_LEGAL_NAME = 'Arquitetura Solut (Informar Razão Social)';
export const BRAND_SLOGAN = 'Designers inspiradores para a vida';
export const BRAND_CITY = 'São Paulo · Zona Norte';
export const LOGO_PATH = '/img/logo-arquitetura-solut.svg';
export const FAVICON_PATH = '/img/logo-arquitetura-solut.svg';

export const WHATSAPP_NUMBER = '';

export const whatsapp = {
  messages: {
    header: 'Olá! Gostaria de solicitar um orçamento de projeto arquitetônico com a {marca}.',
    schedule: 'Olá! Gostaria de agendar uma reunião técnica com a {marca}.',
    floating: 'Olá! Precisa de um projeto arquitetônico para sua obra ou incorporação?',
    mobileBar: 'Olá! Gostaria de falar com um arquiteto da {marca}.',
    formSuccess:
      'Olá! Me chamo {nome}. Enviei uma solicitação no site da {marca} sobre: {situacao}.',
  },
};

export const theme = {
  dark: '#021218',        // Fundo principal escuro (Header, Hero, Footer)
  primary: '#062028',     // Superfície escura secundária (TrustBar, Contato)
  accent: '#2CC990',      // Destaque principal (verde-menta/esmeralda)
  accentText: '#0F7659',  // Destaque em fundo claro (contraste AA)
  button: '#2CC990',      // Botão primário
  buttonHover: '#22A877', // Hover do botão primário
  text: '#1E293B',        // Texto principal
  cardBg: '#FFFFFF',      // Fundo dos cards
  lightBg: '#F0F7F5',     // Fundo claro alternado (Quem somos, FAQ)
};

export const headerConfig = {
  showLogoText: true,
  showMenu: true,
  showWhatsAppButton: true,
  whatsAppButtonText: 'Falar com arquiteto',
  menuItems: [
    { label: 'Início', id: 'inicio' },
    { label: 'Quem somos', id: 'quem-somos' },
    { label: 'Como funciona', id: 'como-funciona' },
    { label: 'Dúvidas', id: 'duvidas' },
    { label: 'Contato', id: 'contato' },
  ],
};

export const HERO_IMAGE =
  'https://images.pexels.com/photos/271667/pexels-photo-271667.jpeg?auto=compress&cs=tinysrgb&w=2400&h=1350&fit=crop';
export const overlayColor = '#ffffffff';
export const overlayOpacity = 0.30;
export const heroGradient = {
  enabled: true,
  direction: 'to right',
  from: 'rgba(21, 36, 51, 0.95)',
  via: 'rgba(20, 24, 31, 0.75)',
  to: 'rgba(20, 24, 31, 0.25)',
};

export const HERO_TITLE = {
  line1: 'Arquiteto e Urbanista ',
  line2: 'Para Projetos em SP',
};

export const HERO_BADGE = `${BRAND_NAME} · ${BRAND_CITY}`;

export const HERO_ROTATING_STYLE = {
  color: '#ffffffff',
  fontSize: '1.5rem',
  textShadow: '0 2px 6px rgba(0, 0, 0, 0.55)',
};

export const HERO_ROTATING_PHRASES = [
  'Projetos residenciais e comerciais com foco em viabilidade técnica e estética',
  'Soluções completas para construtoras, incorporadoras e proprietários de imóveis',
  'Planejamento arquitetônico alinhado às normas e prazos da construção civil',
  'Atendimento dedicado na Zona Norte de São Paulo e região',
  'Solicite uma análise preliminar do seu terreno ou empreendimento',
];

export const HERO_SUBTITLE =
  'Desenvolvimento de projetos arquitetônicos modernos para construtoras, incorporadoras e proprietários de imóveis na Zona Norte de São Paulo.';

export const HERO_TRUST_BADGES = [
  'Atendimento técnico personalizado',
  'Viabilidade e estética integrada',
  'Atuação na Zona Norte de São Paulo',
];

export const TRUST_BAR_ITEMS = [
  { icon: 'clock', text: 'Atendimento ágil e técnico' },
  { icon: 'clipboard', text: 'Estudo de viabilidade' },
  { icon: 'shield', text: 'Projetos conforme normas' },
  { icon: 'heart', text: 'Designers inspiradores' },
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
  title: 'Solicite um orçamento de projeto',
  subtitle: 'Preencha em 30 segundos. Retornamos pelo WhatsApp.',
  submitText: 'Solicitar análise do projeto',
  securityNote: 'Seus dados são tratados com sigilo e conforme a LGPD.',
  requireConsent: false,
  consentText: 'Concordo com o tratamento dos meus dados para retorno.',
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
      label: 'Tipo de projeto',
      type: 'select',
      required: true,
      placeholder: 'Selecione uma opção',
      enabled: true,
      options: [
        'Projeto para Construtora / Incorporadora',
        'Projeto Residencial (Casa / Sobrado)',
        'Projeto Comercial / Corporativo',
        'Reforma e Regularização de Imóvel',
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
    'https://images.pexels.com/photos/1109541/pexels-photo-1109541.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop',
  imageAlt: 'Projeto arquitetônico moderno desenvolvido pela Arquitetura Solut em São Paulo',
  title: 'Quem somos',
  highlightsTitle: 'Nossas Especialidades',
  subtitle: 'Designers inspiradores para a vida e eficiência para a construção civil.',
  description:
    'A Arquitetura Solut atua na Zona Norte de São Paulo desenvolvendo projetos arquitetônicos para construtores, incorporadores e proprietários de imóveis que buscam funcionalidade, estética contemporânea e segurança técnica.',
  highlights: [
    {
      title: 'Incorporação e Construtoras',
      description: 'Estudos de viabilidade, projetos legais e executivos otimizados para obra.',
    },
    {
      title: 'Arquitetura Residencial',
      description: 'Projetos sob medida para casas e apartamentos com conforto e identidade.',
    },
    {
      title: 'Projetos Comerciais',
      description: 'Espaços corporativos e comerciais planejados para valorizar o negócio.',
    },
  ],
};

export const howItWorksSection = {
  enabled: true,
  title: 'Como funciona o atendimento',
  subtitle: 'Etapas claras para transformar seu terreno ou imóvel em um projeto executável.',
  steps: [
    {
      number: '1',
      icon: 'clipboard',
      title: 'Briefing inicial',
      description: 'Entendemos o perfil do terreno, objetivos da obra e prazos pelo formulário ou WhatsApp.',
    },
    {
      number: '2',
      icon: 'scan',
      title: 'Estudo de viabilidade',
      description: 'Analisamos parâmetros urbanísticos, legislação local e potencial construtivo.',
    },
    {
      number: '3',
      icon: 'shield',
      title: 'Anteprojeto e aprovação',
      description: 'Desenvolvemos a solução arquitetônica moderna e preparamos os documentos legais.',
    },
    {
      number: '4',
      icon: 'smile',
      title: 'Projeto executivo',
      description: 'Entrega detalhada para execução segura e econômica no canteiro de obras.',
    },
  ],
};

export const faqSection = {
  enabled: true,
  title: 'Dúvidas frequentes',
  subtitle: 'Esclarecimentos sobre contratação e desenvolvimento de projetos arquitetônicos.',
  items: [
    {
      question: 'Vocês atendem tanto construtoras quanto proprietários de imóveis?',
      answer:
        'Sim. Desenvolvemos projetos para incorporadoras e construtoras da construção civil, além de projetos residenciais e comerciais para proprietários.',
    },
    {
      question: 'O que é necessário para iniciar um estudo de projeto?',
      answer:
        'Informações básicas do terreno ou imóvel (endereço, metragem ou matrícula) e o objetivo da construção ou reforma.',
    },
    {
      question: 'Qual a região de atendimento presencial?',
      answer:
        'Atuamos presencialmente na Zona Norte de São Paulo e região, com reuniões de alinhamento também em formato digital.',
    },
  ],
};

export const contactSection = {
  enabled: true,
  title: 'Contato e localização',
  address: 'São Paulo - Zona Norte (Informar endereço completo)',
  hours: 'Segunda a Sexta: 09:00h às 18:00h (Informar)',
  phone: '(Informar telefone)',
  email: '(Informar e-mail)',
  mapEmbedUrl: '',
};

export const PRIVACY_CONFIG = {
  legalBasis: 'Execução de procedimentos preliminares relacionados a orçamento e projeto arquitetônico',
  purpose: 'Contato comercial, análise preliminar e retorno pela Arquitetura Solut',
  retention: 'Pelo período necessário ao atendimento ou conforme solicitação de exclusão',
};

export const footerConfig = {
  cnpj: '',
  professionalReg: 'CAU/SP (Informar quando aplicável)',
  social: {
    instagram: '',
    facebook: '',
    youtube: '',
    linkedin: '',
  },
  privacyText:
    'Em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018), os dados informados neste formulário são utilizados exclusivamente para contato e elaboração de orçamento pela Arquitetura Solut.',
};

export const floatingWhatsApp = {
  enabled: true,
  bubbleText: 'Fale com a gente',
};

export const mobileBarConfig = {
  enabled: true,
  text: 'Falar com arquiteto',
};

export const tracking = {
  enableCookieBanner: true,
  requireConsent: true,
  enableRemarketing: true,
  cookieBannerText: 'Usamos cookies para melhorar sua experiência e medir campanhas.',
  cookiesPolicyUrl: '/privacidade',
  ga4Id: import.meta.env.VITE_GA4_ID || '',
  gtmId: import.meta.env.VITE_GTM_ID || '',
  googleAdsId: import.meta.env.VITE_GADS_ID || '',
  googleAdsConversionLabel: import.meta.env.VITE_GADS_CONVERSION_LABEL || '',
  metaPixelId: import.meta.env.VITE_META_PIXEL_ID || '',
};

export const SEO = {
  title: 'Arquitetura Solut | Projetos Arquitetônicos em São Paulo',
  description:
    'Projetos arquitetônicos para construtores, incorporadores e proprietários na Zona Norte de São Paulo. Solicite análise e orçamento.',
  keywords:
    'arquitetura zona norte são paulo, projetos arquitetônicos para construtores, arquitetura para incorporadoras, arquiteto são paulo',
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
  ] as RecomendacaoItem[],
};

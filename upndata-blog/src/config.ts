/* ============================================================================
   ARQUIVO DE CONFIGURAÇÃO — UPNDATA MARKETING DIGITAL (LP FACTORY V2)
   ========================================================================== */

export const LP_ID = import.meta.env.VITE_LP_ID || 'upndata-blog';
export const LEAD_API_URL = import.meta.env.VITE_LEAD_API_URL || '';

export const BRAND_NAME = 'Upndata Marketing Digital';
export const BRAND_LEGAL_NAME = 'Upndata Marketing Digital';
export const BRAND_SLOGAN = 'Criação de Sites Otimizados a Vendas';
export const BRAND_CITY = '';
export const LOGO_PATH = '';
export const FAVICON_PATH = '/favicon.png';

export const WHATSAPP_NUMBER = '5511999999999';

export const whatsapp = {
  messages: {
    header: 'Olá! Vim pelo site da {marca} e quero criar um site otimizado para vendas.',
    schedule: 'Olá! Gostaria de solicitar uma proposta com a {marca}.',
    floating: 'Olá! Precisa de um site profissional, SEO ou gestão de tráfego pago?',
    mobileBar: 'Olá! Gostaria de falar com a {marca}.',
    formSuccess:
      'Olá! Me chamo {nome}. Enviei uma solicitação no site da {marca} sobre: {situacao}.',
  },
};

export const theme = {
  dark: '#0B1E3D',      // Azul marinho profundo (referência)
  primary: '#0B1E3D',   // Azul corporativo
  accent: '#EF4444',    // Vermelho/coral de destaque (referência)
  button: '#10B981',    // Esmeralda de conversão (referência)
  buttonHover: '#059669',
  text: '#1E293B',
  cardBg: '#FFFFFF',
};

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

export const HERO_IMAGE =
  'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1067&fit=crop';
export const overlayColor = '#061329';
export const overlayOpacity = 0.63;

export const HERO_TITLE = {
  line1: 'Sites Otimizados',
  line2: 'para Vender Mais',
};

export const HERO_BADGE = `${BRAND_NAME} · ${BRAND_CITY}`;

export const HERO_ROTATING_STYLE = {
  color: '#f7fafaff',
  fontSize: '2rem',
  textShadow: '0 1px 3px rgba(250, 250, 250, 1)',
};

export const HERO_ROTATING_PHRASES = [
  'Seu site atual não gera contatos nem pedidos de orçamento?',
  'Quer aparecer nas primeiras posições do Google com SEO técnico?',
  'Precisa de campanhas no Google Ads e Meta Ads focadas em conversão?',
  'Quer transformar visitantes em leads qualificados todos os dias?',
  'Solicite uma análise gratuita da sua presença digital!',
];

export const HERO_SUBTITLE =
  'Desenvolvemos sites rápidos, landing pages de alta conversão, SEO estratégico e campanhas de tráfego pago para profissionais liberais e empresas';

export const HERO_TRUST_BADGES = [
  'Foco em geração de Leads',
  'Posicionamento no Google',
  'Gestao de campanhas de Marketing',
  'Estratégia focada em resultados',
  'Sites Otimizados e Profissionais',
  'Integrações com CRMs e WhatsApp',
];

export const HERO_FEATURE_CARDS = [
  {
    badge: 'Incluso',
    title: 'Sites de Alta Conversão',
    description: 'Estrutura pensada para transformar visitantes em contatos no WhatsApp e formulário.',
  },
  {
    badge: 'SEO',
    title: 'Otimização para o Google',
    description: 'Código limpo, carregamento rápido e estrutura semântica para ranqueamento orgânico.',
  },
  {
    badge: '100% Humano',
    title: 'Suporte Estratégico',
    description: 'Acompanhamento direto para ajustar campanhas e melhorar resultados continuamente.',
  },
  {
    badge: 'Tráfego',
    title: 'Google & Meta Ads',
    description: 'Páginas preparadas com Pixel, GA4 e UTMs para medir cada real investido.',
  },
];

export const TRUST_BAR_ITEMS = [
  { icon: 'clock', text: 'Carregamento rápido' },
  { icon: 'clipboard', text: 'Captura de leads' },
  { icon: 'shield', text: 'Conformidade LGPD' },
  { icon: 'heart', text: 'Foco em vendas' },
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
  title: 'Solicite sua proposta',
  subtitle: 'Preencha em 30 segundos. Retornamos pelo WhatsApp.',
  submitText: 'Quero vender mais com meu site',
  securityNote: 'Seus dados estão protegidos conforme a LGPD.',
  requireConsent: false,
  consentText: 'Concordo com o tratamento dos meus dados para retorno.',
  fields: [
    {
      name: 'nome',
      label: 'Seu nome completo',
      type: 'text',
      required: true,
      placeholder: 'Ex.: Mariana Costa',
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
      placeholder: 'seuemail@empresa.com.br',
      enabled: true,
    },
    {
      name: 'situacao',
      label: 'O que você precisa hoje?',
      type: 'select',
      required: true,
      placeholder: 'Selecione uma opção',
      enabled: true,
      options: [
        'Criar um site ou Landing Page de vendas',
        'Otimizar SEO e aparecer no Google',
        'Campanhas de Tráfego Pago (Google / Meta Ads)',
        'Estrutura completa de Marketing Digital',
        'Outros / Preciso de Orientação',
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
    'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop',
  imageAlt: 'Equipe de marketing digital analisando métricas de conversão',
  title: 'Quem somos',
  subtitle: 'Estratégia, design e tecnologia orientados a vendas.',
  highlightsTitle: 'Nossas Especialidades',
  description:
    'A Upndata Marketing Digital ajuda profissionais liberais e empresas em todo o Brasil a fortalecer sua imagem profissional, atrair visitantes qualificados e converter acessos em vendas reais.',
  highlights: [
    {
      title: 'Landing Pages & Sites',
      description: 'Páginas rápidas, responsivas e estruturadas para gerar leads todos os dias.',
    },
    {
      title: 'SEO & Conteúdo Estratégico',
      description: 'Otimização técnica e semântica para conquistar tráfego orgânico qualificado.',
    },
    {
      title: 'Gestão de Tráfego & Analytics',
      description: 'Campanhas no Google Ads e Meta Ads com rastreamento completo de UTMs e conversões.',
    },
  ],
};

export const howItWorksSection = {
  enabled: true,
  title: 'Como funciona nosso processo',
  subtitle: 'Da estratégia à publicação, tudo pensado para gerar resultados mensuráveis.',
  steps: [
    {
      number: '1',
      icon: 'clipboard',
      title: 'Diagnóstico',
      description: 'Entendemos seu negócio, público-alvo e objetivos comerciais.',
    },
    {
      number: '2',
      icon: 'scan',
      title: 'Estruturação',
      description: 'Definimos copy persuasiva, SEO, design responsivo e pontos de conversão.',
    },
    {
      number: '3',
      icon: 'shield',
      title: 'Implementação',
      description: 'Publicamos com alta performance, Pixel, GA4 e conformidade LGPD.',
    },
    {
      number: '4',
      icon: 'smile',
      title: 'Otimização contínua',
      description: 'Acompanhamos os dados de acesso e leads para escalar suas vendas.',
    },
  ],
};

export const faqSection = {
  enabled: true,
  title: 'Dúvidas frequentes',
  subtitle: 'Respostas rápidas sobre criação de sites, SEO e captação de leads.',
  items: [
    {
      question: 'Qual a diferença entre um site comum e uma Landing Page otimizada?',
      answer:
        'Um site comum apenas apresenta informações; uma Landing Page otimizada é desenhada com foco total em conversão, velocidade, SEO e captura de leads.',
    },
    {
      question: 'O site já vem preparado para Google Ads e Meta Ads?',
      answer:
        'Sim. Integramos Meta Pixel, Google Analytics 4, Google Ads e rastreamento de UTMs com banner de consentimento de cookies.',
    },
    {
      question: 'Vocês atendem empresas fora de São Paulo?',
      answer:
        'Sim. Atendemos profissionais liberais e empresas em todo o território nacional.',
    },
  ],
};

export const contactSection = {
  enabled: true,
  title: 'Contato e atendimento',
  address: 'Rua Pirituba, 100 - Vila Guedes - São Paulo - SP - Brasil',
  hours: 'Segunda a Sexta: 09:00h às 17:00h',
  phone: '(11) 99999-9999 (Informar)',
  email: 'contato@upndata.com.br (Informar)',
  mapEmbedUrl: '',
};

export const PRIVACY_CONFIG = {
  legalBasis: 'Execução de procedimentos preliminares relacionados a proposta comercial',
  purpose: 'Contato comercial pela Upndata Marketing Digital',
  retention: 'Pelo período necessário ao atendimento ou conforme solicitação de exclusão',
};

export const footerConfig = {
  cnpj: '',
  professionalReg: '',
  social: {
    instagram: 'https://instagram.com/x/',
    facebook: 'https://facebook.com/x/',
    youtube: '',
    linkedin: 'https://linkedin.com/in/x/',
  },
  privacyText:
    'Em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018), os dados informados neste formulário são utilizados exclusivamente para contato comercial pela Upndata Marketing Digital.',
};

export const floatingWhatsApp = {
  enabled: true,
  bubbleText: 'Fale com a gente',
};

export const mobileBarConfig = {
  enabled: true,
  text: 'Solicitar proposta',
};

export const tracking = {
  enableCookieBanner: true,
  requireConsent: true,
  enableRemarketing: true,
  cookieBannerText: 'Usamos cookies para melhorar sua experiência, respeitando as policita de privacidade',
  cookiesPolicyUrl: '/privacidade',
  ga4Id: import.meta.env.VITE_GA4_ID || '',
  gtmId: import.meta.env.VITE_GTM_ID || '',
  googleAdsId: '',
  metaPixelId: import.meta.env.VITE_META_PIXEL_ID || '0000000000000000',
};

export const SEO = {
  title: `${BRAND_NAME} — ${BRAND_SLOGAN}`,
  description:
    'Criação de sites otimizados para vendas, captura de leads, SEO e campanhas de marketing digital em todo o Brasil.',
  keywords: 'criação de sites, marketing digital, captura de leads, SEO, tráfego pago',
  image: HERO_IMAGE,
  canonicalUrl: '',
};

/* ============================================================================
   ARQUIVO DE CONFIGURAÇÃO — REGULARIZA SP (LP FACTORY V3)
   ========================================================================== */

export const LP_ID = import.meta.env.VITE_LP_ID || 'regulariza-sp-v3';
export const LEAD_API_URL = import.meta.env.VITE_LEAD_API_URL || '';
export const LEAD_SHEET_URL = '';
export const SHOW_DEMO_BANNER = true;

export const BRAND_NAME = 'Regulariza SP';
export const BRAND_LEGAL_NAME = 'Regulariza SP';
export const BRAND_SLOGAN = 'Responsabilidade e Respeito São Nosso Maior Patrimônio';
export const BRAND_CITY = 'São Paulo - Capital';
export const LOGO_PATH = '/img/logo-regulariza-sp.svg';
export const FAVICON_PATH = '/img/logo-regulariza-sp.svg';

export const WHATSAPP_NUMBER = '';

export const whatsapp = {
  messages: {
    header: 'Olá! Gostaria de solicitar uma análise de regularização com a {marca}',
    schedule: 'Olá! Gostaria de agendar uma avaliação imobiliária com a {marca}',
    floating: 'Olá! Precisa regularizar um imóvel residencial ou comercial em São Paulo?',
    mobileBar: 'Olá! Gostaria de falar com a {marca}',
    formSuccess:
      'Olá! Me chamo {nome} e enviei uma solicitação no site da {marca} sobre: {situacao}',
  },
};

export const theme = {
  dark: '#084B5E',
  primary: '#085468',
  accent: '#9EC8D3',
  accentText: '#064252',
  button: '#085468',
  buttonHover: '#074353',
  text: '#1E293B',
  textMuted: '#475569',
  textOnDark: '#FFFFFF',
  cardBg: '#FFFFFF',
  lightBg: '#F4F6F7',
  border: '#D6E0E3',
  accentSoft: '#EBF2F4',
  pillBg: 'rgba(158, 200, 211, 0.16)',
  pillBorder: 'rgba(158, 200, 211, 0.42)',
  whatsapp: '#16A34A',
  whatsappHover: '#15803D',
  heroFrom: '#063B4B',
  heroVia: '#084B5E',
  heroTo: '#0B4F62',
  heroAngle: '120deg',
  overlay: '#063B4B',
  overlayOpacity: 0.82,
  heroLight: true,
  heroTitle: '#FFFFFF',
  heroSubtitle: '#E2ECEF',
  heroHighlight: '#9EC8D3',
};

export const headerConfig = {
  showLogoText: true,
  showMenu: true,
  showWhatsAppButton: true,
  whatsAppButtonText: 'Falar com Especialista',
  menuItems: [
    { label: 'Início', id: 'inicio' },
    { label: 'Serviços', id: 'especialidades' },
    { label: 'Sobre', id: 'quem-somos' },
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
      highlightText: 'Regularização em São Paulo:',
      text: 'Atendimento técnico para imóveis residenciais e comerciais',
      href: '#contato',
      openInNewTab: false,
    },
    {
      highlightText: 'Alvará de Funcionamento e AVCB:',
      text: 'Evite multas e interdições no seu ponto comercial',
      href: '#contato',
      openInNewTab: false,
    },
    {
      highlightText: 'Escritura, Habite-se e Averbação:',
      text: 'Desbloqueie financiamento bancário e valorize seu patrimônio',
      href: '#contato',
      openInNewTab: false,
    },
  ],
  highlightText: 'Regularização em São Paulo:',
  text: 'Atendimento técnico para imóveis residenciais e comerciais',
  href: '#contato',
  openInNewTab: false,
  ariaLabel: 'Regularização de Imóveis em São Paulo',
};

export const HERO_IMAGE =
  'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1067&fit=crop';
export const HERO_BG_IMAGE = '';
export const overlayColor = theme.overlay;
export const overlayOpacity = theme.overlayOpacity;

export const HERO_TITLE = {
  line1: 'Regularização de Imóveis',
  line2: 'em São Paulo - Capital',
};

export const HERO_BADGE = `${BRAND_NAME} · ${BRAND_CITY}`;

export const HERO_ROTATING_STYLE = {
  color: '#9EC8D3',
  fontSize: '1.125rem',
  textShadow: '0 2px 6px rgba(0, 0, 0, 0.45)',
};

export const HERO_ROTATING_PHRASES = [
  'Imóvel sem escritura ou construção não averbada na matrícula',
  'Obras e reformas feitas sem alvará ou sem Habite-se',
  'Divergência de metragem no IPTU ou bloqueio para financiamento',
  'Alvará de funcionamento e AVCB para evitar multas e interdição',
  'Terrenos com medidas erradas, sem divisão ou travados em inventário',
];

export const HERO_SUBTITLE =
  'Soluções técnicas e documentais para proprietários de imóveis e empresários em São Paulo regularizarem seu patrimônio com segurança';

export const HERO_TRUST_BADGES = [
  'Análise técnica completa',
  'Atuação em São Paulo - Capital',
  'Atendimento para imóveis e empresas',
  'Transparência em cada etapa',
];

export const TRUST_BAR_ITEMS = [
  { icon: 'shield', text: 'Escritura e Averbação' },
  { icon: 'clipboard', text: 'Habite-se e Alvará' },
  { icon: 'clock', text: 'AVCB e Comércio' },
  { icon: 'heart', text: 'IPTU e Inventário' },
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
  version: '3.0',
  title: 'Solicite uma Análise do seu Imóvel',
  subtitle: 'Preencha em 30 segundos. Retornamos pelo WhatsApp',
  submitText: 'Solicitar Análise Gratuita',
  securityNote: 'Seus dados são protegidos conforme a LGPD',
  requireConsent: false,
  consentText: 'Concordo com o tratamento dos meus dados para retorno',
  fields: [
    {
      name: 'nome',
      label: 'Nome completo',
      type: 'text',
      required: true,
      placeholder: 'Seu nome',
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
      placeholder: 'voce@exemplo.com',
      enabled: true,
    },
    {
      name: 'situacao',
      label: 'Serviço de interesse',
      type: 'select',
      required: true,
      placeholder: 'Selecione a situação do imóvel',
      enabled: true,
      options: [
        'Imóvel sem escritura ou construção não averbada',
        'Falta de Habite-se ou obra sem alvará',
        'Alvará de funcionamento e AVCB comercial',
        'Divergência de metragem no IPTU ou financiamento',
        'Imóvel travado em inventário ou divisão de terreno',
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
  eyebrow: 'SOBRE A REGULARIZA SP',
  teamBadge: 'Atuação técnica e documental',
  image:
    'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop',
  imageAlt: 'Equipe técnica de regularização de imóveis em São Paulo',
  title: 'Segurança técnica e patrimonial para o seu imóvel em São Paulo',
  highlightsTitle: 'Serviços de Regularização Imobiliária',
  subtitle: 'Atendimento para proprietários de imóveis e empresários na Capital Paulista',
  description:
    'Atuamos ao lado de proprietários de imóveis e empresários em São Paulo para resolver pendências documentais, construtivas e comerciais com responsabilidade e respeito',
  bullets: [
    'Diagnóstico claro da situação cadastral e registral do imóvel',
    'Acompanhamento técnico de processos na Prefeitura e Cartórios',
    'Prevenção de multas, embargos, interdições e desvalorização na venda',
    'Atendimento direto e transparente do início ao documento emitido',
  ],
  stats: [
    { value: '+5 anos', label: 'De experiência técnica' },
    { value: '+500', label: 'Clientes atendidos' },
    { value: '4.9 ★', label: 'Nota de satisfação' },
  ] as { value: string; label: string }[],
  highlights: [
    {
      title: 'Escritura e Averbação',
      description:
        'Regularização de imóveis de gaveta e averbação de construções na matrícula para garantir segurança jurídica e financiamento',
    },
    {
      title: 'Habite-se e Alvará de Obra',
      description:
        'Aprovação técnica de edificações e reformas realizadas sem alvará junto à Prefeitura de São Paulo',
    },
    {
      title: 'Alvará Comercial, AVCB e IPTU',
      description:
        'Regularização de pontos comerciais para evitar multas e interdições, além de correção de metragem no IPTU e inventários',
    },
  ],
};

export const specialtiesSection = {
  enabled: true,
  title: 'Serviços de Regularização Imobiliária',
  items: [
    {
      title: 'Escritura e Averbação',
      description:
        'Regularização de imóveis de gaveta, construção não averbada na matrícula e desbloqueio para financiamento bancário',
    },
    {
      title: 'Habite-se e Alvará de Obra',
      description:
        'Emissão de Habite-se, regularização de obras e reformas feitas sem alvará e adequação às normas municipais',
    },
    {
      title: 'Alvará Comercial e AVCB',
      description:
        'Alvará de funcionamento e Auto de Vistoria do Corpo de Bombeiros (AVCB) para pontos comerciais evitarem multas e interdições',
    },
    {
      title: 'IPTU, Terrenos e Inventário',
      description:
        'Correção de divergência de metragem no IPTU, divisão de terrenos com medidas erradas e destravamento de inventários',
    },
  ],
};

export const finalCtaSection = {
  enabled: true,
  title: 'Pronto para regularizar seu imóvel em São Paulo?',
  subtitle:
    'Fale com a equipe da Regulariza SP e receba uma orientação inicial sobre os documentos e etapas necessárias',
  primaryButtonText: 'Solicitar Análise',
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
      title: 'Análise Inicial',
      description: 'Você informa a situação do imóvel pelo formulário ou WhatsApp',
    },
    {
      number: '2',
      icon: 'scan',
      title: 'Levantamento Técnico',
      description: 'Analisamos matrícula, IPTU, planta e exigências da Prefeitura ou Bombeiros',
    },
    {
      number: '3',
      icon: 'shield',
      title: 'Plano de Regularização',
      description: 'Apresentamos o caminho técnico e documental com prazos e etapas claras',
    },
    {
      number: '4',
      icon: 'smile',
      title: 'Imóvel Regularizado',
      description: 'Documentação emitida e averbada para venda, financiamento ou funcionamento',
    },
  ],
};

export const faqSection = {
  enabled: true,
  title: 'Dúvidas frequentes',
  subtitle: 'Respostas diretas sobre regularização de imóveis em São Paulo',
  items: [
    {
      question: 'Posso financiar um imóvel com construção não averbada?',
      answer:
        'Na maioria dos casos, os bancos exigem que a construção esteja averbada na matrícula e com Habite-se para liberar o financiamento imobiliário',
    },
    {
      question: 'O que acontece se meu ponto comercial funcionar sem alvará ou AVCB?',
      answer:
        'O estabelecimento fica sujeito a multas, notificações e até interdição pela fiscalização municipal ou pelo Corpo de Bombeiros',
    },
    {
      question: 'É possível corrigir divergência de metragem no IPTU?',
      answer:
        'Sim, realizamos o levantamento técnico e o protocolo de atualização cadastral junto à Prefeitura de São Paulo para alinhar a área real ao cadastro',
    },
    {
      question: 'Imóvel de gaveta ou travado em inventário tem solução?',
      answer:
        'Sim, cada caso é avaliado individualmente para definir a via documental mais adequada para regularizar a posse e a propriedade',
    },
    {
      question: 'Quanto tempo leva para regularizar um imóvel em São Paulo?',
      answer:
        'O prazo varia conforme a complexidade do caso e o órgão responsável (Prefeitura, Cartório ou Bombeiros), sendo informado na análise inicial',
    },
    {
      question: 'Quais documentos preciso ter para iniciar a análise?',
      answer:
        'Matrícula atualizada ou contrato de compra e venda, carnê de IPTU e, se houver, planta ou projeto do imóvel',
    },
    {
      question: 'Vocês atendem imóveis comerciais e galpões além de residências?',
      answer:
        'Sim, atendemos tanto proprietários de imóveis residenciais quanto empresários que precisam de alvará de funcionamento e AVCB',
    },
    {
      question: 'O que é a averbação de construção na matrícula?',
      answer:
        'É o registro oficial no Cartório de Imóveis que confirma a existência da área construída, valorizando o bem e permitindo financiamento',
    },
    {
      question: 'Reformas feitas sem alvará podem ser regularizadas depois?',
      answer:
        'Sim, mediante levantamento técnico e aprovação junto à Prefeitura de São Paulo, adequando o imóvel às normas vigentes',
    },
    {
      question: 'Como funciona o atendimento da Regulariza SP?',
      answer:
        'Você envia os dados pelo formulário ou WhatsApp, realizamos a análise preliminar e apresentamos o plano técnico para regularização',
    },
  ],
};

export const contactSection = {
  enabled: true,
  title: 'Fale com a Regulariza SP',
  address: 'São Paulo - Capital (Atendimento presencial e digital)',
  hours: 'Segunda a Sexta: 09:00h às 18:00h',
  phone: '',
  email: '',
  mapEmbedUrl: '',
};

export const PRIVACY_CONFIG = {
  legalBasis: 'Execução de procedimentos preliminares relacionados a contrato de prestação de serviços',
  purpose: 'Análise preliminar e contato comercial sobre regularização de imóveis pela Regulariza SP',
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
    'Em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018), os dados informados neste formulário são utilizados exclusivamente para análise preliminar e contato comercial pela Regulariza SP',
};

export const floatingWhatsApp = {
  enabled: true,
  bubbleText: 'Fale com um especialista',
};

export const mobileBarConfig = {
  enabled: true,
  text: 'Solicitar Análise',
};

export const tracking = {
  ga4Id: import.meta.env.VITE_GA4_ID || '',
  gtmId: import.meta.env.VITE_GTM_ID || '',
  googleAdsId: import.meta.env.VITE_GADS_ID || '',
  googleAdsConversionLabel: import.meta.env.VITE_GADS_CONVERSION_LABEL || '',
  metaPixelId: import.meta.env.VITE_META_PIXEL_ID || '',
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
  title: `${BRAND_NAME} | Regularização de Imóveis em São Paulo`,
  description:
    'Regularização de imóveis em São Paulo: escritura, averbação, Habite-se, alvará de funcionamento, AVCB, IPTU e inventário. Solicite uma análise',
  image: HERO_IMAGE,
  canonicalUrl: '',
};

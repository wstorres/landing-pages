/* ============================================================================
   ARQUIVO DE CONFIGURAÇÃO — JUVENTUS BARBEARIA (LP FACTORY V3)
   ========================================================================== */

export const LP_ID = import.meta.env.VITE_LP_ID || 'juventus-barbearia-pirituba';
export const LEAD_API_URL = import.meta.env.VITE_LEAD_API_URL || '';

export const BRAND_NAME = 'Juventus Barbearia';
export const BRAND_LEGAL_NAME = 'Juventus Barbearia';
export const BRAND_SLOGAN = 'Responsabilidade e Respeito São Nosso Maior Patrimônio';
export const BRAND_CITY = 'São Paulo · Pirituba';
export const LOGO_PATH = '/img/logo-juventus.svg';
export const FAVICON_PATH = '/img/logo-juventus.svg';

export const WHATSAPP_NUMBER = '';

export const whatsapp = {
  messages: {
    header: 'Olá! Vim pelo site da {marca} e gostaria de agendar um horário',
    schedule: 'Olá! Gostaria de agendar um horário na {marca} em Pirituba',
    floating: 'Olá! Quer agendar seu corte ou barba na {marca}?',
    mobileBar: 'Olá! Gostaria de falar com a {marca}',
    formSuccess:
      'Olá! Me chamo {nome}. Enviei uma solicitação no site da {marca} para: {situacao}',
  },
};

export const theme = {
  dark: '#111315',
  primary: '#1C1F24',
  accent: '#C89B3C',
  accentText: '#8A6619',
  button: '#C89B3C',
  buttonHover: '#B4882E',
  text: '#18181B',
  textMuted: '#52525B',
  textOnDark: '#F4F4F5',
  cardBg: '#FFFFFF',
  lightBg: '#F8F7F4',
  border: '#E4E2DD',
  accentSoft: '#FBF6EB',
  pillBg: '#27272A',
  pillBorder: '#3F3F46',
  whatsapp: '#16A34A',
  whatsappHover: '#15803D',
  heroFrom: '#0B0D0F',
  heroVia: '#14171A',
  heroTo: '#1F2429',
  heroAngle: '135deg',
  overlay: '#0B0D0F',
  overlayOpacity: 0.72,
};

export const headerConfig = {
  showLogoText: true,
  showMenu: true,
  showWhatsAppButton: true,
  whatsAppButtonText: 'Agendar horário',
  menuItems: [
    { label: 'Início', id: 'inicio' },
    { label: 'A Barbearia', id: 'quem-somos' },
    { label: 'Como funciona', id: 'como-funciona' },
    { label: 'Dúvidas', id: 'duvidas' },
    { label: 'Contato', id: 'contato' },
  ],
};

export const HERO_IMAGE =
  'https://images.pexels.com/photos/1319460/pexels-photo-1319460.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1067&fit=crop';
export const overlayColor = theme.overlay;
export const overlayOpacity = theme.overlayOpacity;

export const HERO_TITLE = {
  line1: 'Corte Masculino e Barba',
  line2: 'em Pirituba, São Paulo',
};

export const HERO_BADGE = `${BRAND_NAME} · ${BRAND_CITY}`;

export const HERO_ROTATING_STYLE = {
  color: '#E7C873',
  fontSize: '1.9rem',
  textShadow: '0 2px 6px rgba(0, 0, 0, 0.5)',
};

export const HERO_ROTATING_PHRASES = [
  'Ambiente exclusivo e agradável para cuidar do seu visual',
  'Corte masculino tradicional ou moderno com acabamento preciso',
  'Barba alinhada com toalha quente e atenção aos detalhes',
  'Atendimento dedicado para homens de 18 a 60 anos em Pirituba',
  'Responsabilidade e respeito em cada atendimento',
  'Agende seu horário pelo formulário de forma rápida',
];

export const HERO_SUBTITLE =
  'Um espaço masculino em Pirituba pensado para você cortar o cabelo, cuidar da barba com capricho e relaxar com atendimento de qualidade';

export const HERO_TRUST_BADGES = [
  'Ambiente exclusivo para homens',
  'Corte tradicional e moderno',
  'Cuidado completo com a barba',
  'Atendimento em Pirituba · SP',
];

export const TRUST_BAR_ITEMS = [
  { icon: 'clock', text: 'Horário respeitado' },
  { icon: 'clipboard', text: 'Agendamento rápido' },
  { icon: 'shield', text: 'Higiene e precisão' },
  { icon: 'heart', text: 'Respeito ao cliente' },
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
  title: 'Agende seu horário',
  subtitle: 'Preencha em 30 segundos. Retornamos pelo WhatsApp',
  submitText: 'Solicitar agendamento',
  securityNote: 'Seus dados estão protegidos conforme a LGPD',
  requireConsent: false,
  consentText: 'Concordo com o tratamento dos meus dados para agendamento',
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
      label: 'Qual serviço você procura?',
      type: 'select',
      required: true,
      placeholder: 'Selecione uma opção',
      enabled: true,
      options: [
        'Corte Masculino',
        'Barba Completa',
        'Combo Corte + Barba',
        'Acabamento / Pezinho e Sobrancelha',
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
  title: 'A Barbearia',
  subtitle: 'Tradição, capricho e ambiente masculino em Pirituba',
  description:
    'A Juventus Barbearia oferece um espaço exclusivo para homens de 18 a 60 anos que valorizam um bom corte de cabelo, barba bem feita e um momento de descontração com atendimento respeitoso',
  highlights: [
    {
      title: 'Ambiente Masculino',
      description: 'Espaço confortável e descontraído para você cuidar do visual sem pressa',
    },
    {
      title: 'Corte e Barba com Capricho',
      description: 'Técnica tradicional e acabamento detalhado adaptado ao seu estilo',
    },
    {
      title: 'Responsabilidade e Respeito',
      description: 'Compromisso com a pontualidade, higiene e satisfação em cada visita',
    },
  ],
};

export const howItWorksSection = {
  enabled: true,
  title: 'Como funciona o atendimento',
  subtitle: 'Simples, direto e sem espera desnecessária',
  steps: [
    {
      number: '1',
      icon: 'clipboard',
      title: 'Escolha o serviço',
      description: 'Selecione corte, barba ou combo no formulário acima',
    },
    {
      number: '2',
      icon: 'scan',
      title: 'Confirmação rápida',
      description: 'Nossa equipe confirma o melhor horário disponível pelo WhatsApp',
    },
    {
      number: '3',
      icon: 'shield',
      title: 'Atendimento exclusivo',
      description: 'Chegue no horário combinado e aproveite o ambiente da barbearia',
    },
    {
      number: '4',
      icon: 'smile',
      title: 'Visual renovado',
      description: 'Saia com corte e barba alinhados com padrão tradicional de qualidade',
    },
  ],
};

export const faqSection = {
  enabled: true,
  title: 'Dúvidas frequentes',
  subtitle: 'Informações sobre serviços, horários e atendimento em Pirituba',
  items: [
    {
      question: 'Onde fica a Juventus Barbearia?',
      answer:
        'Atendemos na região de Pirituba, em São Paulo/SP, com fácil acesso para clientes do bairro e arredores',
    },
    {
      question: 'Preciso agendar horário antes de ir?',
      answer:
        'Recomendamos solicitar seu horário pelo formulário desta página para garantir atendimento sem espera',
    },
    {
      question: 'Quais serviços vocês realizam?',
      answer:
        'Realizamos corte masculino tradicional e moderno, barba completa, combo corte + barba e acabamentos',
    },
    {
      question: 'Qual o público atendido pela barbearia?',
      answer:
        'Nosso ambiente é exclusivo para homens, atendendo principalmente de 18 a 60 anos que buscam cuidado e respeito',
    },
  ],
};

export const contactSection = {
  enabled: true,
  title: 'Contato e localização',
  address: 'Pirituba · São Paulo - SP',
  hours: 'A definir',
  phone: 'A definir',
  email: 'A definir',
  mapEmbedUrl: '',
};

export const PRIVACY_CONFIG = {
  legalBasis: 'Execução de procedimentos preliminares relacionados ao agendamento de serviços',
  purpose: 'Contato e confirmação de horário na Juventus Barbearia',
  retention: 'Pelo período necessário ao atendimento ou conforme solicitação de exclusão',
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
    'Em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018), os dados informados neste formulário são utilizados exclusivamente para contato e agendamento pela Juventus Barbearia',
};

export const floatingWhatsApp = {
  enabled: Boolean(WHATSAPP_NUMBER),
  bubbleText: 'Agendar horário',
};

export const mobileBarConfig = {
  enabled: Boolean(WHATSAPP_NUMBER),
  text: 'Agendar horário',
};

export const tracking = {
  ga4Id: import.meta.env.VITE_GA4_ID || '',
  gtmId: import.meta.env.VITE_GTM_ID || '',
  metaPixelId: import.meta.env.VITE_META_PIXEL_ID || '',
  requireConsent: false,
};

export const SEO = {
  title: `${BRAND_NAME} — Barbearia Masculina em Pirituba, São Paulo`,
  description:
    'Juventus Barbearia em Pirituba, São Paulo. Corte masculino, barba com capricho e ambiente exclusivo para homens',
  image: HERO_IMAGE,
  canonicalUrl: '',
};

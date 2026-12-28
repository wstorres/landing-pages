/* ============================================================================
   ARQUIVO DE CONFIGURAÇÃO — MÉRITO REGULARIZAÇÃO E AUDITORIA DE IMÓVEIS
   ========================================================================== */

export const LP_ID = import.meta.env.VITE_LP_ID || 'template-usucapiao-v2';
export const LEAD_API_URL = import.meta.env.VITE_LEAD_API_URL || '';
export const LEAD_SHEET_URL = '';
export const SHOW_DEMO_BANNER = false;

export const BRAND_NAME = 'Mérito Regularização e Auditoria de Imóveis';
export const BRAND_LEGAL_NAME = 'Mérito Regularização e Auditoria de Imóveis';
export const BRAND_SLOGAN = 'Responsabilidade e Compromisso São Nosso Maior Patrimônio';
export const BRAND_CITY = 'São Paulo - SP';
export const LOGO_PATH = '/img/merito-logo.jpg';
export const FAVICON_PATH = '/img/logo-merito-regularizacao.svg';

export const WHATSAPP_NUMBER = '5511985653852';

export const whatsapp = {
  messages: {
    header: 'Olá! Gostaria de solicitar uma orientação sobre usucapião com a {marca}',
    schedule: 'Olá! Gostaria de agendar uma análise documental de usucapião com a {marca}',
    floating: 'Olá! Precisa de orientação para pedido de usucapião em São Paulo?',
    mobileBar: 'Olá! Gostaria de falar com a {marca}',
    formSuccess:
      'Olá! Me chamo {nome} e enviei uma solicitação no site da {marca} sobre: {situacao}',
  },
};

export const theme = {
  dark: '#192D4F',
  primary: '#1B3258',
  accent: '#C8963E',
  accentText: '#A87525',
  button: '#C8963E',
  buttonHover: '#B6812E',
  text: '#192D4F',
  textMuted: '#64748B',
  textOnDark: '#E7ECF3',
  cardBg: '#FFFFFF',
  lightBg: '#F6F7F8',
  border: '#D9E0E8',
  accentSoft: '#F6EBD7',
  pillBg: '#243858',
  pillBorder: '#3C526F',
  whatsapp: '#16843F',
  whatsappHover: '#116B33',
  heroFrom: '#192D4F',
  heroVia: '#1C3459',
  heroTo: '#192D4F',
  heroAngle: '135deg',
  overlay: '#192D4F',
  overlayOpacity: 0.28,
  heroLight: true,
  heroTitle: '#FFFFFF',
  heroSubtitle: '#FFFFFF',
  heroHighlight: '#C8963E',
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
  enabled: false,
  intervalMs: 10000,
  items: [],
  highlightText: '',
  text: '',
  href: '#contato',
  openInNewTab: false,
  ariaLabel: 'Aviso institucional',
};

export const HERO_IMAGE =
  'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1067&fit=crop';
export const HERO_BG_IMAGE = '/img/hero-bg-regularizacao.jpg';
export const overlayColor = theme.overlay;
export const overlayOpacity = theme.overlayOpacity;

export const HERO_TITLE = {
  line1: 'USUCAPIÃO',
  line2: 'Conquiste a Escritura Definitiva',
};

export const HERO_BADGE = `${BRAND_NAME} · ${BRAND_CITY}`;

export const HERO_ROTATING_STYLE = {
  color: '#C8963E',
  fontSize: '1.125rem',
  textShadow: '0 2px 6px rgba(0, 0, 0, 0.55)',
};

export const HERO_ROTATING_PHRASES = [
  'Construção completa do processo de usucapião urbano e rural',
  'Levantamento de provas, dossiê documental e ata notarial',
  'Plantas, levantamento planialtimétrico e vistorias do imóvel',
  'Pedido de matrícula, alvarás e raio-x completo do imóvel',
  'Atendimento especializado em todo o Estado de São Paulo',
];

export const HERO_SUBTITLE =
  'Auxiliamos na condução do seu processo de usucapião com total segurança jurídica. Cuidamos de todo o levantamento estratégico de provas e organizamos a documentação completa do imóvel, entregando um dossiê técnico e jurídico irrefutável para o seu caso.';

export const HERO_TRUST_BADGES = [
  'Construção de Dossiê',
  'Levantamento de Provas',
  'Estratégia Processual',
  'Emissão de Documentos',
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
  title: 'Fale com Especialista Agora',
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
        'Usucapião Extraordinário ou Ordinário',
        'Usucapião Especial Urbano ou Rural',
        'Levantamento de provas, dossiê e ata notarial',
        'Plantas, levantamento planialtimétrico e vistorias',
        'Pedido de matrícula, raio-x do imóvel ou alvarás',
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
  eyebrow: 'Especialistas em Usucapião',
  teamBadge: 'Dossiê técnico e jurídico',
  image:
    'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop',
  imageAlt: 'Equipe técnica especialista em processos de usucapião em São Paulo',
  title: 'Modalidades de Usucapião na Lei',
  highlightsTitle: 'Nossas Especialidades em Usucapião',
  subtitle: 'Atuação dedicada exclusivamente às modalidades de usucapião urbano e rural previstas em lei',
  description:
    'A Mérito Regularização e Auditoria de Imóveis é especialista na estruturação completa de processos de usucapião. Identificamos a modalidade exata do seu caso, reunimos as provas de posse e verificamos benefícios legais como a gratuidade de justiça',
  bullets: [
    'Enquadramento preciso na modalidade de usucapião prevista em lei',
    'Levantamento estratégico de provas, ata notarial e dossiê completo',
    'Análise de gratuidade de justiça (art. 98 do CPC) e benefícios legais',
    'Usucapião judicial e extrajudicial em todo o Estado de São Paulo',
  ],
  stats: [] as { value: string; label: string }[],
  highlights: [
    {
      title: 'Usucapião Extraordinário (Art. 1.238 CC)',
      description: 'Posse mansa e pacífica por 15 anos, ou 10 anos com moradia habitual ou obras produtivas, sem exigir justo título',
    },
    {
      title: 'Usucapião Ordinário (Art. 1.242 CC)',
      description: 'Posse contínua por 10 anos com justo título e boa-fé, podendo ser reduzida para 5 anos em hipóteses legais',
    },
    {
      title: 'Usucapião Especial Urbano e Rural',
      description: 'Posse por 5 anos para moradia: imóvel urbano de até 250 m² (Art. 183 CF) ou área rural de até 50 hectares produtivos (Art. 191 CF)',
    },
    {
      title: 'Usucapião Familiar e Extrajudicial',
      description: 'Usucapião Familiar por 2 anos de posse exclusiva (Art. 1.240-A CC) e via Extrajudicial em cartório (Art. 216-A LRP)',
    },
  ],
};

export const specialtiesSection = {
  enabled: true,
  title: 'Nossas Especialidades em Usucapião',
  items: [
    {
      title: 'Usucapião Extraordinário (Art. 1.238 CC)',
      description: 'Posse mansa e pacífica por 15 anos, ou 10 anos com moradia habitual ou obras produtivas, sem exigir justo título',
    },
    {
      title: 'Usucapião Ordinário (Art. 1.242 CC)',
      description: 'Posse contínua por 10 anos com justo título e boa-fé, podendo ser reduzida para 5 anos em hipóteses legais',
    },
    {
      title: 'Usucapião Especial Urbano e Rural',
      description: 'Posse por 5 anos para moradia: imóvel urbano de até 250 m² (Art. 183 CF) ou área rural de até 50 hectares produtivos (Art. 191 CF)',
    },
    {
      title: 'Usucapião Familiar e Extrajudicial',
      description: 'Usucapião Familiar por 2 anos de posse exclusiva (Art. 1.240-A CC) e via Extrajudicial em cartório (Art. 216-A LRP)',
    },
  ],
};

export const finalCtaSection = {
  enabled: true,
  title: 'Precisa de orientação para pedido de usucapião em São Paulo?',
  subtitle:
    'Conte a situação do seu imóvel para nossa equipe realizar uma análise preliminar e indicar o melhor caminho',
  primaryButtonText: 'Solicitar análise do meu imóvel',
  whatsappButtonText: 'Falar no WhatsApp',
};

export const howItWorksSection = {
  enabled: true,
  title: 'Como funciona o processo de usucapião',
  subtitle: 'Passo a passo estratégico para conquistar a matrícula definitiva do seu imóvel',
  steps: [
    {
      number: '1',
      icon: 'clipboard',
      title: 'Enquadramento legal',
      description: 'Analisamos o tempo e o tipo de posse para definir a modalidade exata de usucapião e verificar direito à gratuidade de justiça',
    },
    {
      number: '2',
      icon: 'scan',
      title: 'Levantamento de provas',
      description: 'Reunimos comprovantes de posse, contas, IPTU, testemunhas e elaboramos planta e levantamento planialtimétrico',
    },
    {
      number: '3',
      icon: 'shield',
      title: 'Dossiê e Ata Notarial',
      description: 'Estruturamos o dossiê técnico e jurídico irrefutável para instrução do pedido judicial ou extrajudicial em cartório',
    },
    {
      number: '4',
      icon: 'smile',
      title: 'Matrícula em seu nome',
      description: 'Acompanhamento completo até o registro da propriedade definitiva na matrícula do imóvel',
    },
  ],
};

export const faqSection = {
  enabled: true,
  title: 'Dúvidas frequentes sobre Usucapião',
  subtitle: 'Respostas diretas sobre modalidades, prazos, provas e gratuidade de justiça',
  items: [
    {
      question: 'Quais modalidades de usucapião existem na lei brasileira?',
      answer:
        'As principais são: Usucapião Extraordinário (15 ou 10 anos), Ordinário (10 ou 5 anos com justo título), Especial Urbano (5 anos até 250 m²), Especial Rural (5 anos até 50 ha), Familiar (2 anos) e Extrajudicial em cartório',
    },
    {
      question: 'Tenho direito à gratuidade de justiça no processo de usucapião?',
      answer:
        'Sim, quem não possui condições de arcar com as custas processuais sem prejuízo do próprio sustento pode requerer a gratuidade de justiça prevista no art. 98 do CPC, além de benefícios legais específicos conforme a modalidade',
    },
    {
      question: 'Qual a diferença entre usucapião judicial e extrajudicial?',
      answer:
        'O usucapião extrajudicial é feito diretamente no Cartório de Registro de Imóveis com ata notarial e planta quando não há disputa; já o judicial é utilizado quando há necessidade de decisão do juiz ou pedido de gratuidade de justiça',
    },
    {
      question: 'Quais provas são necessárias para comprovar a posse no usucapião?',
      answer:
        'Contratos de compra e venda ou cessão, carnês de IPTU, contas de água e luz, notas fiscais de reformas, declarações de vizinhos, fotos antigas e planta com levantamento planialtimétrico',
    },
    {
      question: 'Posso somar o tempo de posse do antigo morador ou dos meus pais?',
      answer:
        'Sim. A lei permite a soma das posses (accessio possessionis ou sucessio possessionis) desde que a posse anterior também tenha sido mansa, pacífica e contínua',
    },
    {
      question: 'Imóvel de gaveta ou sem escritura pode ser regularizado por usucapião?',
      answer:
        'Sim. É uma das situações mais comuns. Avaliamos os documentos existentes para enquadrar na modalidade mais rápida e segura de usucapião',
    },
    {
      question: 'Como a Mérito Regularização pode me ajudar?',
      answer:
        'Usamos nossa expertise técnica para realizar o levantamento estratégico de provas e construir toda a documentação necessária — incluindo dossiê, plantas e orientação para ata notarial — buscando sempre o menor custo possível e avaliando benefícios como a gratuidade de justiça',
    },
    {
      question: 'Não tenho documentação nenhuma, mas tenho provas de moradia. Posso fazer o pedido de usucapião?',
      answer:
        'Sim. Mesmo sem escritura ou contrato, modalidades como o Usucapião Extraordinário e o Especial Urbano ou Rural permitem comprovar a posse por meio de contas de consumo, correspondências, fotos antigas, declarações de vizinhos e levantamento técnico do imóvel',
    },
  ],
};

export const contactSection = {
  enabled: true,
  title: 'Contato e atendimento',
  address: 'Rua Funchal, 123 - Vila Olímpia - São Paulo - SP',
  hours: 'Segunda a Sexta: 09:00 às 18:00',
  phone: '(11) 98565-3852',
  email: 'atendimento@merito-regulariza.com',
  mapEmbedUrl: '',
};

export const PRIVACY_CONFIG = {
  legalBasis: 'Execução de procedimentos preliminares relacionados a contrato de prestação de serviços',
  purpose: 'Auditoria preliminar e contato comercial sobre usucapião e regularização de imóveis pela Mérito Regularização e Auditoria de Imóveis',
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
    'Em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018), os dados informados neste formulário são utilizados exclusivamente para análise preliminar e contato comercial pela Mérito Regularização e Auditoria de Imóveis',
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
  title: `USUCAPIÃO de Imóveis Urbanos e Rurais | ${BRAND_NAME}`,
  description:
    'Especialistas em usucapião de imóveis urbanos e rurais em São Paulo. Levantamento de provas, dossiê, ata notarial, plantas, levantamento planialtimétrico e pedido de matrícula',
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
  badge: 'Resultados Comprovados',
  title: 'Experiência e segurança jurídica para o seu patrimônio',
  subtitle:
    'Atuação técnica especializada em regularização imobiliária urbana e rural em São Paulo, com foco em agilidade e conformidade legal',
  numbers: [
    {
      value: '+5',
      label: 'Anos de experiência',
      detail: 'Atuação dedicada em São Paulo - SP',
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

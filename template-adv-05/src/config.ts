/* ============================================================================
   ARQUIVO DE CONFIGURAÇÃO — ADVOGADO TRABALHISTA ME (LP FACTORY V3)
   ========================================================================== */

export const LP_ID = import.meta.env.VITE_LP_ID || 'advogado-trabalhista-me-v5';
export const LEAD_API_URL = import.meta.env.VITE_LEAD_API_URL || '';

export const BRAND_NAME = 'Advogado Trabalhista ME';
export const BRAND_LEGAL_NAME = 'Advogado Trabalhista ME (Informar Razão Social)';
export const BRAND_SLOGAN = 'Responsabilidade e Respeito são nosso maior patrimônio';
export const BRAND_CITY = 'São Paulo · Campinas Zona Sul';
export const LOGO_PATH = '/favicon.png';
export const FAVICON_PATH = '/favicon.png';

export const WHATSAPP_NUMBER = '';

export const whatsapp = {
  messages: {
    header: 'Olá! Gostaria de solicitar uma análise trabalhista com a {marca}',
    schedule: 'Olá! Gostaria de agendar um atendimento trabalhista com a {marca}',
    floating: 'Olá! Precisa de orientação em Direito Trabalhista?',
    mobileBar: 'Olá! Gostaria de falar com um advogado trabalhista da {marca}',
    formSuccess:
      'Olá! Me chamo {nome}. Enviei uma solicitação no site da {marca} sobre: {situacao}',
  },
};

export const theme = {
  dark: '#192D4F',        // Azul-marinho institucional (Header, Hero, Diferenciais)
  primary: '#0F1E36',     // Azul-marinho profundo (Rodapé, card escuro)
  accent: '#C8963E',      // Dourado institucional (CTA Header, destaques)
  accentText: '#946A22',  // Dourado escuro para contraste AA sobre fundo claro
  button: '#16843F',      // Verde de conversão (WhatsApp / CTA principal)
  buttonHover: '#116B33', // Verde escurecido no hover
  text: '#192D4F',        // Texto principal sobre fundo claro
  cardBg: '#FFFFFF',      // Fundo dos cards
  lightBg: '#F7F3EC',     // Fundo claro alternado (areia/bege suave)
};

export const headerConfig = {
  showLogoText: true,
  showMenu: true,
  showWhatsAppButton: true,
  whatsAppButtonText: 'Falar com Advogado',
  menuItems: [
    { label: 'Início', id: 'inicio' },
    { label: 'Quem somos', id: 'quem-somos' },
    { label: 'Áreas de atuação', id: 'areas' },
    { label: 'Como funciona', id: 'como-funciona' },
    { label: 'Dúvidas', id: 'duvidas' },
    { label: 'Contato', id: 'contato' },
  ],
};

export const HERO_IMAGE =
  'https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1067&fit=crop';
export const overlayColor = '#0F1E36';
export const overlayOpacity = 0.25;
export const heroGradient = {
  enabled: true,
  direction: 'to right',
  from: 'rgba(25, 45, 79, 0.96)',
  via: 'rgba(15, 30, 54, 0.88)',
  to: 'rgba(15, 30, 54, 0.78)',
};

export const HERO_TITLE = {
  line1: 'Advogado Trabalhista',
  line2: 'em São Paulo e Campinas',
};

export const HERO_BADGE = `${BRAND_NAME} · ${BRAND_CITY}`;

export const HERO_ROTATING_STYLE = {
  color: '#E2BE7E',
  fontSize: '1.125rem',
  textShadow: '0 2px 6px rgba(0, 0, 0, 0.45)',
};

export const HERO_ROTATING_PHRASES = [
  'Foi demitido e não recebeu suas verbas rescisórias corretamente',
  'Trabalha sem registro em carteira ou sofre com horas extras não pagas',
  'Enfrenta assédio moral, desvio de função ou condições irregulares',
  'Precisa de orientação sobre rescisão indireta ou acordo trabalhista',
  'Atendimento sigiloso para trabalhadores empregados ou demitidos',
];

export const HERO_SUBTITLE =
  'Defesa técnica e atendimento humanizado em Direito Trabalhista para trabalhadores que tiveram seus direitos violados em São Paulo e Campinas';

export const HERO_TRUST_BADGES = [
  'Atendimento sigiloso e individualizado',
  'Análise documental completa do seu caso',
  'Atuação em São Paulo e Campinas Zona Sul',
  'Orientação clara sobre seus direitos',
];

export const TRUST_BAR_ITEMS = [
  { icon: 'clock', text: 'Atendimento ágil e claro' },
  { icon: 'clipboard', text: 'Análise do seu caso' },
  { icon: 'shield', text: 'Ética e sigilo profissional' },
  { icon: 'heart', text: 'Acompanhamento dedicado' },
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
  title: 'Solicite uma Análise do seu Caso',
  subtitle: 'Preencha em 30 segundos. Retornamos pelo WhatsApp',
  submitText: 'Solicitar análise do caso',
  securityNote: 'Seus dados são tratados com sigilo e conforme a LGPD',
  requireConsent: true,
  consentText:
    'Concordo com o tratamento dos meus dados exclusivamente para retorno sobre minha solicitação trabalhista, conforme a LGPD',
  fields: [
    {
      name: 'nome',
      label: 'Nome completo',
      type: 'text',
      required: true,
      placeholder: 'Digite seu nome',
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
      placeholder: 'seu@email.com',
      enabled: true,
    },
    {
      name: 'situacao',
      label: 'Assunto trabalhista',
      type: 'select',
      required: true,
      placeholder: 'Selecione sua situação',
      enabled: true,
      options: [
        'Demissão e verbas rescisórias',
        'Horas extras e adicional noturno',
        'Trabalho sem carteira assinada',
        'Rescisão indireta (falta grave da empresa)',
        'Assédio moral ou desvio de função',
        'Outro assunto trabalhista',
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
    'https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop',
  imageAlt: 'Atendimento jurídico trabalhista realizado pela Advogado Trabalhista ME',
  title: 'Quem somos',
  highlightsTitle: 'Nossos Pilares',
  subtitle: 'Responsabilidade e respeito na defesa do trabalhador',
  description:
    'A Advogado Trabalhista ME atua com foco exclusivo na proteção dos direitos de trabalhadores empregados ou demitidos que enfrentam irregularidades na relação de trabalho, oferecendo análise documental transparente desde o primeiro contato',
  highlights: [
    {
      title: 'Análise trabalhista detalhada',
      description: 'Verificação de verbas rescisórias, horas extras, FGTS, INSS e adicionais devidos',
    },
    {
      title: 'Atendimento direto e sigiloso',
      description: 'Comunicação clara, sem termos complicados e com total confidencialidade',
    },
    {
      title: 'Atuação estratégica',
      description: 'Condução técnica em negociações, acordos e reclamações trabalhistas',
    },
  ],
};

export const differentialsSection = {
  enabled: true,
  eyebrow: 'Por que escolher nosso atendimento',
  title: 'Compromisso técnico com os direitos do trabalhador',
  items: [
    {
      title: 'Atendimento sigiloso',
      description: 'Total discrição para trabalhadores que ainda estão empregados ou já foram desligados',
    },
    {
      title: 'Análise documental',
      description: 'Conferência minuciosa de holerites, extrato de FGTS, ponto e termo de rescisão',
    },
    {
      title: 'Comunicação clara',
      description: 'Explicação objetiva sobre seus direitos, prazos e etapas do procedimento',
    },
    {
      title: 'Atuação dedicada',
      description: 'Acompanhamento próximo em negociações extrajudiciais e ações trabalhistas',
    },
  ],
};

export const servicesSection = {
  enabled: true,
  eyebrow: 'Áreas de atuação',
  title: 'Como podemos defender seus direitos trabalhistas',
  subtitle: 'Atuação especializada nas principais demandas de trabalhadores em São Paulo e Campinas',
  items: [
    {
      title: 'Verbas Rescisórias',
      description: 'Conferência e cobrança de saldo de salário, aviso prévio, férias, 13º e multa de 40% do FGTS',
    },
    {
      title: 'Horas Extras e Adicionais',
      description: 'Apuração de horas extras não pagas, adicional noturno, insalubridade e periculosidade',
    },
    {
      title: 'Vínculo Empregatício',
      description: 'Reconhecimento de trabalho sem carteira assinada ou pejotização irregular',
    },
    {
      title: 'Rescisão Indireta',
      description: 'Encerramento do contrato por falta grave da empresa, preservando todos os direitos',
    },
    {
      title: 'Assédio Moral e Desvio',
      description: 'Atuação em casos de cobranças abusivas, humilhações ou acúmulo de função',
    },
    {
      title: 'Acordos Trabalhistas',
      description: 'Orientação e representação em negociações e homologação de acordos com segurança',
    },
  ],
};

export const howItWorksSection = {
  enabled: true,
  title: 'Como funciona o atendimento',
  subtitle: 'Um processo simples e transparente para você entender seus direitos',
  steps: [
    {
      number: '1',
      icon: 'clipboard',
      title: 'Primeiro contato',
      description: 'Você envia sua dúvida pelo formulário ou WhatsApp informando o que aconteceu',
    },
    {
      number: '2',
      icon: 'scan',
      title: 'Análise documental',
      description: 'Avaliamos contrato, carteira de trabalho, holerites e provas disponíveis',
    },
    {
      number: '3',
      icon: 'shield',
      title: 'Orientação jurídica',
      description: 'Explicamos quais direitos foram violados e os caminhos possíveis para o caso',
    },
    {
      number: '4',
      icon: 'smile',
      title: 'Atuação no caso',
      description: 'Iniciamos a medida cabível, seja acordo extrajudicial ou ação trabalhista',
    },
  ],
  note: 'Atendimento realizado com sigilo profissional e em conformidade com as normas da OAB',
};

export const faqSection = {
  enabled: true,
  title: 'Dúvidas comuns',
  subtitle: 'Esclarecimentos sobre direitos trabalhistas e atendimento jurídico',
  items: [
    {
      question: 'Qual o prazo para entrar com uma reclamação trabalhista?',
      answer:
        'Após o término do contrato de trabalho, o trabalhador tem até 2 anos para ingressar com a ação trabalhista, podendo cobrar os direitos referentes aos últimos 5 anos trabalhados',
    },
    {
      question: 'Trabalhei sem carteira assinada, ainda tenho direitos?',
      answer:
        'Sim. Havendo subordinação, habitualidade, pessoalidade e salário, é possível buscar o reconhecimento do vínculo empregatício e o pagamento de todas as verbas devidas',
    },
    {
      question: 'O que é rescisão indireta?',
      answer:
        'É a justa causa aplicada pelo trabalhador contra a empresa quando esta comete falta grave, como atraso frequente de salários, falta de depósito do FGTS ou assédio moral',
    },
    {
      question: 'Quais documentos são importantes para analisar meu caso?',
      answer:
        'Carteira de trabalho (física ou digital), contrato, holerites, termo de rescisão, extrato do FGTS, conversas e registros de ponto ajudam na análise inicial',
    },
    {
      question: 'O atendimento é sigiloso para quem ainda está empregado?',
      answer:
        'Sim. Todas as informações compartilhadas são protegidas pelo sigilo profissional da advocacia, sem qualquer contato com a empresa sem sua autorização',
    },
  ],
};

export const contactSection = {
  enabled: true,
  title: 'Fale com nossa equipe trabalhista',
  address: 'Atendimento presencial e digital — São Paulo e Campinas (Zona Sul)',
  hours: 'Segunda a Sexta: horário comercial (Informar)',
  phone: '(Informar telefone)',
  email: '(Informar e-mail)',
  mapEmbedUrl: '',
};

export const PRIVACY_CONFIG = {
  legalBasis: 'Execução de procedimentos preliminares relacionados a solicitação do titular (Art. 7º, V da LGPD)',
  purpose: 'Atendimento jurídico inicial e retorno sobre solicitações em Direito Trabalhista pela Advogado Trabalhista ME',
  retention: 'Pelo período necessário ao atendimento ou conforme solicitação de exclusão',
};

export const footerConfig = {
  cnpj: '',
  professionalReg: 'OAB/SP (Informar registro)',
  social: {
    instagram: '',
    facebook: '',
    youtube: '',
    linkedin: '',
  },
  privacyText:
    'Em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018), os dados informados neste formulário são utilizados exclusivamente para contato e análise inicial pela Advogado Trabalhista ME',
};

export const floatingWhatsApp = {
  enabled: true,
  bubbleText: 'Falar no WhatsApp',
};

export const mobileBarConfig = {
  enabled: true,
  text: 'Falar com Advogado',
};

export const tracking = {
  enableCookieBanner: true,
  requireConsent: true,
  enableRemarketing: true,
  cookieBannerText:
    'Utilizamos cookies essenciais e, mediante seu consentimento, cookies de análise e remarketing para melhorar sua experiência',
  cookiesPolicyUrl: '/privacidade',
  ga4Id: import.meta.env.VITE_GA4_ID || '',
  gtmId: import.meta.env.VITE_GTM_ID || '',
  googleAdsId: import.meta.env.VITE_GADS_ID || '',
  googleAdsConversionLabel: import.meta.env.VITE_GADS_CONVERSION_LABEL || '',
  metaPixelId: import.meta.env.VITE_META_PIXEL_ID || '',
};

export const SEO = {
  title: 'Advogado Trabalhista ME | Direito Trabalhista em São Paulo e Campinas',
  description:
    'Atuação em Direito Trabalhista para trabalhadores empregados ou demitidos em São Paulo e Campinas. Solicite análise do seu caso',
  keywords:
    'advogado trabalhista são paulo, advogado trabalhista campinas, reclamação trabalhista, rescisão indireta, verbas rescisórias',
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
  enabled: false,
  titulo: 'Recomendações',
  rotulo: 'O que dizem nossos clientes',
  porVista: 3,
  maxItens: 6,
  fonte: 'manual' as 'manual' | 'google',
  itens: [] as RecomendacaoItem[],
};

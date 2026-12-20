/* ============================================================================
   ARQUIVO DE CONFIGURAÇÃO — ADVOCACIA CARDOSO E ASSOCIADOS (LP FACTORY V2)
   ========================================================================== */

export const LP_ID = import.meta.env.VITE_LP_ID || 'advogado-cardoso-blog';
export const LEAD_API_URL = import.meta.env.VITE_LEAD_API_URL || '';

export const BRAND_NAME = 'Advocacia Cardoso e Associados';
export const BRAND_LEGAL_NAME = 'Advocacia Luiz e Associados Ltda';
export const BRAND_SLOGAN = 'Respeito e Compromisso é o Nosso Maior Patrimônio';
export const BRAND_CITY = 'São Paulo · Zona Oeste';
export const LOGO_PATH = '/img/logo-justica-verde.svg';
export const FAVICON_PATH = '/favicon.png';

export const WHATSAPP_NUMBER = '5511999999999';

export const whatsapp = {
  messages: {
    header: 'Olá! Gostaria de agendar uma orientação jurídica com a {marca}.',
    schedule: 'Olá! Gostaria de agendar uma consulta na {marca}.',
    floating: 'Olá! Precisa de orientação em Direito Previdenciário, Civil ou Família?',
    mobileBar: 'Olá! Gostaria de falar com um advogado da {marca}.',
    formSuccess:
      'Olá! Me chamo {nome}. Enviei uma solicitação no site da {marca} sobre: {situacao}.',
  },
};


export const theme = {
  // ===== CORES PRINCIPAIS (ligadas) =====
  dark: '#192D4F',        // Azul-marinho: header, rodapé e blocos escuros
  primary: '#1B3258',     // Azul secundário: TrustBar, contato e seções
  accent: '#C8963E',      // Dourado: destaques, títulos, ícones e bordas
  accentText: '#A87525',  // Dourado escuro para textos sobre fundos claros
  button: '#C8963E',      // Fundo dos botões principais
  buttonHover: '#B6812E', // Dourado escurecido no hover
  text: '#192D4F',        // Textos e títulos sobre fundo claro
  cardBg: '#FFFFFF',      // Fundo dos cards
  lightBg: '#F6F7F8',     // Fundo claro alternado das seções

  // ===== FUNDO DO HERO (ligado, é a faixa do topo da página) =====
  heroFrom: '#192D4F',    // Azul-marinho predominante
  heroVia: '#1C3459',     // Azul intermediário
  heroTo: '#192D4F',      // Azul-marinho de fechamento
  heroAngle: '135deg',    // Direção do degradê

  // ===== RESERVA (ainda não ligadas a nenhum componente) =====
  textMuted: '#64748B',   // Texto secundário
  textOnDark: '#E7ECF3',  // Subtítulos sobre fundos escuros
  border: '#D9E0E8',      // Bordas dos cards
  accentSoft: '#F6EBD7',  // Fundo suave dos ícones dourados
  pillBg: '#243858',      // Fundo dos selos do hero
  pillBorder: '#3C526F',  // Borda dos selos
  whatsapp: '#16843F',    // Verde dos botões de WhatsApp
  whatsappHover: '#116B33', // Verde escurecido no hover

  // --- Logo color ===
  logoColor: '#19AFE3',   // Azul turquesa da marca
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
  'https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1067&fit=crop';
export const overlayColor = '#0B192C';
export const overlayOpacity = 0.78;

export const HERO_TITLE = {
  line1: 'Advocacia Previdenciária e Civil',
  line2: 'em São Paulo',
};

export const HERO_BADGE = `${BRAND_NAME} · ${BRAND_CITY}`;

export const HERO_ROTATING_STYLE = {
  color: '#FDE68A',
  fontSize: '1.125rem',
  textShadow: '0 2px 6px rgba(0, 0, 0, 0.55)',
};

export const HERO_ROTATING_PHRASES = [
  'Precisa de orientação sobre aposentadoria ou benefício do INSS?',
  'Está enfrentando questões em Direito de Família ou sucessões?',
  'Busca respaldo jurídico em contratos ou demandas de Direito Civil?',
  'Atendimento para pessoas físicas e empresas na Zona Oeste de SP.',
  'Solicite uma análise preliminar do seu caso com sigilo.',
];

export const HERO_SUBTITLE =
  'Atuação dedicada em Direito Previdenciário, Direito Civil e Direito de Família para pessoas físicas e empresas em São Paulo.';

export const HERO_TRUST_BADGES = [
  'Atendimento ético e sigiloso',
  'Análise documental individualizada',
  'Atuação na Zona Oeste de São Paulo',
  'Não cobramos consulta',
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
  version: '2.0',
  title: 'Solicite uma orientação jurídica',
  subtitle: 'Preencha em 30 segundos. Retornamos pelo WhatsApp.',
  submitText: 'Solicitar orientação pelo WhatsApp',
  securityNote: 'Seus dados são tratados com sigilo e conforme a LGPD.',
  requireConsent: false,
  consentText: 'Concordo com o tratamento dos meus dados para retorno.',
  fields: [
    {
      name: 'nome',
      label: 'Seu nome completo',
      type: 'text',
      required: true,
      placeholder: 'Ex.: Roberto Cardoso',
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
      label: 'Área jurídica de interesse',
      type: 'select',
      required: true,
      placeholder: 'Selecione uma opção',
      enabled: true,
      options: [
        'Direito Previdenciário (INSS / Aposentadoria)',
        'Direito Civil (Contratos / Cobranças / Indenizações)',
        'Direito de Família (Divórcio / Pensão / Inventário)',
        'Consultoria Jurídica Empresarial',
        'Tenho Dúvidas, Preciso de Orientação',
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
  eyebrow: 'Quem vai cuidar do seu caso',
  teamBadge: 'Nossa equipe',
  image:
    'https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop',
  imageAlt: 'Equipe responsável pela consultoria jurídica em São Paulo',
  title: BRAND_NAME,
  highlightsTitle: 'Nossas Especialidades',
  subtitle: 'Consultoria jurídica pautada pelo respeito, sigilo e clareza.',
  description:
    'Um escritório que atua com atenção individual do primeiro contato até a última etapa, oferecendo orientação jurídica clara nas áreas Previdenciária, Civil e de Família.',
  bullets: [
    'Advogados inscritos na OAB/SP',
    'Atendimento online para todo o Brasil e presencial em São Paulo',
    'Linguagem simples, sem "juridiquês"',
    'Você acompanha cada etapa do seu processo',
  ],
  stats: [
    { value: '15+', label: 'anos de atuação' },
    { value: '+1.500', label: 'casos atendidos' },
    { value: '4,9★', label: 'no Google' },
  ],
  highlights: [
    {
      title: 'Direito Previdenciário',
      description: 'Análise de histórico contributivo, aposentadorias, auxílios e revisões no INSS.',
    },
    {
      title: 'Direito Civil',
      description: 'Assessoria em contratos, obrigações, responsabilidade civil e demandas empresariais.',
    },
    {
      title: 'Direito de Família',
      description: 'Condução acolhedora e discreta de divórcios, guarda, pensão e inventários.',
    },
  ],
};

export const specialtiesSection = {
  enabled: true,
  title: 'Nossas Especialidades',
  items: [
    {
      title: 'Direito Previdenciário',
      description: 'Análise de histórico contributivo, aposentadorias, auxílios e revisões no INSS.',
    },
    {
      title: 'Direito Civil',
      description: 'Assessoria em contratos, obrigações, responsabilidade civil e demandas empresariais.',
    },
    {
      title: 'Direito de Família',
      description: 'Condução acolhedora e discreta de divórcios, guarda, pensão e inventários.',
    },
  ],
};

export const finalCtaSection = {
  enabled: true,
  title: 'Precisa de orientação jurídica para o seu caso?',
  subtitle:
    'Conte o que aconteceu. Um advogado analisa sua situação com sigilo profissional e orienta sobre os próximos passos.',
  primaryButtonText: 'Quero analisar meu caso',
  whatsappButtonText: 'Falar no WhatsApp',
};

export const howItWorksSection = {
  enabled: true,
  title: 'Como funciona o atendimento',
  subtitle: 'Etapas organizadas para analisar sua documentação e orientar o melhor caminho.',
  steps: [
    {
      number: '1',
      icon: 'clipboard',
      title: 'Triagem inicial',
      description: 'Entendemos sua dúvida ou demanda jurídica pelo formulário ou WhatsApp.',
    },
    {
      number: '2',
      icon: 'scan',
      title: 'Análise documental',
      description: 'Verificamos os documentos pertinentes ao caso com sigilo profissional.',
    },
    {
      number: '3',
      icon: 'shield',
      title: 'Orientação jurídica',
      description: 'Apresentamos os caminhos legais cabíveis de forma clara e objetiva.',
    },
    {
      number: '4',
      icon: 'smile',
      title: 'Acompanhamento',
      description: 'Condução transparente das medidas administrativas ou judiciais.',
    },
  ],
};

export const faqSection = {
  enabled: true,
  title: 'Dúvidas frequentes',
  subtitle: 'Esclarecimentos gerais sobre atendimento jurídico.',
  items: [
    {
      question: 'Vocês atendem tanto pessoas físicas quanto empresas?',
      answer:
        'Sim. Atuamos em demandas individuais (Previdenciário, Família e Civil) e em consultoria jurídica para empresas.',
    },
    {
      question: 'O atendimento inicial pode ser feito à distância?',
      answer:
        'Sim. A triagem inicial e o envio preliminar de documentos podem ser realizados de forma digital.',
    },
    {
      question: 'Quais documentos devo separar para a primeira conversa?',
      answer:
        'Documentos pessoais básicos e eventuais contratos, extratos do INSS ou notificações relacionadas à sua dúvida.',
    },
  ],
};

export const contactSection = {
  enabled: true,
  title: 'Contato e localização',
  address: 'Rua Pirituba, 100 - Vila Guedes - São Paulo - SP',
  hours: 'Segunda a Sexta: 09:00h às 17:00h',
  phone: '(11) 99999-9999 (Informar)',
  email: 'contato@advocaciacardoso.adv.br (Informar)',
  mapEmbedUrl: '',
};

export const PRIVACY_CONFIG = {
  legalBasis: 'Execução de procedimentos preliminares relacionados a atendimento jurídico',
  purpose: 'Contato e triagem inicial pela Advocacia Cardoso e Associados',
  retention: 'Pelo período necessário ao atendimento ou conforme solicitação de exclusão',
};

export const footerConfig = {
  cnpj: '',
  professionalReg: 'OAB/SP (Informar quando aplicável)',
  social: {
    instagram: 'https://instagram.com/x/',
    facebook: 'https://facebook.com/x/',
    youtube: '',
    linkedin: 'https://linkedin.com/in/x/',
  },
  privacyText:
    'Em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018) e o sigilo profissional da advocacia, os dados informados neste formulário são utilizados exclusivamente para contato e triagem inicial pela Advocacia Cardoso e Associados.',
};

export const floatingWhatsApp = {
  enabled: true,
  bubbleText: 'Fale com a gente',
};

export const mobileBarConfig = {
  enabled: true,
  text: 'Falar com advogado',
};

export const tracking = {
  enableCookieBanner: true,
  requireConsent: true,
  enableRemarketing: true,
  cookieBannerText: 'Usamos cookies para melhorar sua experiência, respeitando ',
  cookiesPolicyUrl: '/privacidade',
  ga4Id: import.meta.env.VITE_GA4_ID || '',
  gtmId: import.meta.env.VITE_GTM_ID || '',
  googleAdsId: import.meta.env.VITE_GADS_ID || '',
  googleAdsConversionLabel: import.meta.env.VITE_GADS_CONVERSION_LABEL || '',
  metaPixelId: import.meta.env.VITE_META_PIXEL_ID || '',
};

export const SEO = {
  title: 'Advocacia Cardoso | Advogado Previdenciário em São Paulo',
  description:
    'Orientação jurídica em Direito Previdenciário (INSS), Civil e Família na Zona Oeste de São Paulo. Análise sigilosa do seu caso. Fale pelo WhatsApp.',
  keywords:
    'advogado previdenciário são paulo, direito previdenciário INSS, advogado civil zona oeste, direito de família são paulo, consultoria jurídica',
  image: HERO_IMAGE,
  // Preencha com o domínio definitivo (ex.: https://www.seusite.adv.br/) quando publicar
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
    {
      nome: '[Nome do cliente 4]',
      texto: '[Cole aqui o depoimento real do cliente 4, com até 5 linhas.]',
      nota: 5,
      data: '2026-03',
      origem: 'Manual',
    },
    {
      nome: '[Nome do cliente 5]',
      texto: '[Cole aqui o depoimento real do cliente 5, com até 5 linhas.]',
      nota: 5,
      data: '2026-02',
      origem: 'Manual',
    },
    {
      nome: '[Nome do cliente 6]',
      texto: '[Cole aqui o depoimento real do cliente 6, com até 5 linhas.]',
      nota: 5,
      data: '2026-01',
      origem: 'Manual',
    },
  ] as RecomendacaoItem[],
};

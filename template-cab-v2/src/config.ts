export interface FormFieldConfig {
  name: string
  label: string
  type: 'text' | 'tel' | 'email' | 'number' | 'select' | 'textarea' | 'checkbox'
  required: boolean
  placeholder?: string
  options?: string[]
  mask?: 'phone' | 'cpf'
  enabled: boolean
}

export const LP_ID = import.meta.env.VITE_LP_ID || 'juventus-barbearia-pirituba'
export const PROJECT_ID = 'template-cab-v2'
export const LEAD_API_URL = import.meta.env.VITE_LEAD_API_URL || ''

export const WHATSAPP_NUMBER = '' // Preencher com DDI+DDD+número (apenas dígitos, ex: 5511999999999)
export const WHATSAPP_DEFAULT_MESSAGE =
  'Olá! Gostaria de agendar um horário na Juventus Barbearia em Pirituba'

export function getWhatsAppUrl(customMessage?: string): string {
  if (!WHATSAPP_NUMBER) return '#contato'
  const text = encodeURIComponent(customMessage || WHATSAPP_DEFAULT_MESSAGE)
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`
}

export const theme = {
  dark: '#0F171A',
  primary: '#55636B',
  accent: '#19B54A',
  accentText: '#117A32', // Contrast >= 4.5:1 sobre lightBg (#FFFFFF)
  button: '#19B54A',
  buttonHover: '#159A3F', // ~10% mais escuro que button
  text: '#111827',
  textMuted: '#4B5563',
  textOnDark: '#FFFFFF',
  cardBg: '#F8F9FA',
  lightBg: '#FFFFFF',
  border: '#E5E7EB',
  accentSoft: '#E8F8ED',
  pillBg: '#F3F4F6',
  pillBorder: '#D1D5DB',
  whatsapp: '#19B54A',
  whatsappHover: '#159A3F',
  heroFrom: '#55636B',
  heroVia: '#3B474E',
  heroTo: '#0F171A',
  heroAngle: '135deg',
  overlay: '#0F171A',
  overlayOpacity: '0.55',
}

export const HERO_ROTATING_STYLE = {
  phrases: [
    'Corte masculino sob medida',
    'Barba alinhada com toalha quente',
    'Ambiente exclusivo para homens em Pirituba',
  ],
  intervalMs: 3200,
}

export const BUSINESS_INFO = {
  name: 'Juventus Barbearia',
  slogan: 'Responsabilidade e Respeito São Nosso Maior Patrimônio',
  segment: 'Barbearia',
  region: 'São Paulo - Pirituba',
  cnpj: '',
  address: 'Pirituba, São Paulo - SP',
  phone: '',
  email: '',
  hours: '',
  social: {
    facebook: '',
    instagram: '',
    linkedin: '',
    youtube: '',
  },
}

export const SEO = {
  title: 'Juventus Barbearia | Barbearia em Pirituba, São Paulo',
  description:
    'Corte de cabelo masculino, barba com capricho e ambiente exclusivo para homens em Pirituba, São Paulo. Agende seu horário na Juventus Barbearia',
  canonical: '', // Preencher com o domínio definitivo antes de publicar
  noindex: false,
  ogImage: '/images/og-image.jpg',
  keywords: {
    primary: 'barbearia em Pirituba',
    secondary: [
      'corte masculino Pirituba',
      'barba e cabelo São Paulo',
      'barbearia tradicional Pirituba',
    ],
    related: [
      'barbeiro masculino',
      'corte degradê',
      'barba alinhada',
      'ambiente exclusivo para homens',
    ],
  },
  city: 'São Paulo',
  region: 'Capital',
}

export const tracking = {
  enableCookieBanner: true,
  requireConsent: true,
  enableRemarketing: true,
  cookiesPolicyUrl: '/privacidade',
  cookieBannerText:
    'Utilizamos cookies essenciais e, com seu consentimento, ferramentas de análise e remarketing para melhorar sua experiência',
  ga4Id: import.meta.env.VITE_GA4_ID || '',
  gtmId: import.meta.env.VITE_GTM_ID || '',
  metaPixelId: import.meta.env.VITE_META_PIXEL_ID || '',
  gadsId: import.meta.env.VITE_GADS_ID || '',
  gadsConversionLabel: import.meta.env.VITE_GADS_CONVERSION_LABEL || '',
  conversionEvent: 'lead_created' as const,
}

export const FORM_CONFIG = {
  subtitle: 'Preencha em 30 segundos. Retornamos pelo WhatsApp',
  submitLabel: 'AGENDAR HORÁRIO',
  version: '1.0.0',
  fields: [
    {
      name: 'name',
      label: 'Seu nome',
      type: 'text',
      required: true,
      placeholder: 'Como prefere ser chamado',
      enabled: true,
    },
    {
      name: 'whatsapp',
      label: 'WhatsApp com DDD',
      type: 'tel',
      required: true,
      placeholder: '(11) 99999-9999',
      mask: 'phone',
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
      name: 'service',
      label: 'Serviço de interesse',
      type: 'select',
      required: true,
      options: ['Corte masculino', 'Barba completa', 'Corte + Barba', 'Acabamento / Pezinho'],
      enabled: true,
    },
  ] as FormFieldConfig[],
}

export const PRIVACY_CONFIG = {
  showNotice: false, // Conforme briefing: Aviso de privacidade [não]
  legalBase: 'Execução de procedimento preliminar de agendamento a pedido do titular',
  purpose: 'Contato via WhatsApp para confirmação de horário e atendimento na barbearia',
  retention: 'Dados mantidos apenas pelo tempo necessário ao atendimento',
}

export const SITE_CONTENT = {
  nav: [
    { label: 'O CONCEITO', href: '#problema' },
    { label: 'DIFERENCIAIS', href: '#diferenciais' },
    { label: 'COMO FUNCIONA', href: '#como-funciona' },
    { label: 'FAQ', href: '#faq' },
    { label: 'CONTATO', href: '#contato' },
  ],
  hero: {
    eyebrow: 'BARBEARIA EM PIRITUBA · SÃO PAULO',
    title: 'SEU VISUAL MASCULINO COM RESPEITO E CAPRICHO',
    subtitle:
      'Um ambiente exclusivo para homens em Pirituba que valorizam corte bem feito, barba alinhada e atendimento sem pressa',
    cta: 'AGENDAR HORÁRIO',
    secondaryCta: 'CONHECER SERVIÇOS',
  },
  problem: {
    eyebrow: 'O PADRÃO QUE VOCÊ MERECE',
    title: 'A DIFERENÇA ENTRE UM CORTE COMUM E UM ATENDIMENTO DE VERDADE',
    intro:
      'Quem cuida da própria aparência sabe que barbearia não é tudo igual. O resultado no espelho depende de atenção, técnica e respeito ao seu tempo',
    negativeTitle: 'O QUE VOCÊ NÃO ENCONTRA AQUI',
    negativeItems: [
      'Atendimento apressado sem ouvir o que você realmente quer',
      'Ambiente barulhento ou desconfortável para relaxar',
      'Acabamento irregular que perde o formato em poucos dias',
      'Falta de higiene ou equipamentos mal conservados',
    ],
    positiveTitle: 'O PADRÃO JUVENTUS BARBEARIA',
    positiveItems: [
      'Escuta atenta para entender seu estilo e rotina',
      'Ambiente exclusivo para homens, tranquilo e acolhedor',
      'Corte e barba executados com precisão e capricho',
      'Responsabilidade e respeito em cada detalhe do atendimento',
    ],
  },
  gallery: {
    eyebrow: 'RESULTADO NA PRÁTICA',
    title: 'TRANSFORMAÇÃO VISÍVEL EM CADA DETALHE',
    cta: 'QUERO AGENDAR MEU HORÁRIO',
    items: [
      {
        title: 'Corte Social Clássico',
        caption: 'Alinhamento limpo nas laterais e topo estruturado para o dia a dia',
      },
      {
        title: 'Degradê & Barba Alinhada',
        caption: 'Transição suave e contorno de barba definido com navalha',
      },
      {
        title: 'Barba Completa com Toalha Quente',
        caption: 'Hidratação, alinhamento simétrico e acabamento confortável',
      },
    ],
  },
  highlight: {
    title: 'POR QUE HOMENS DE TODAS AS IDADES ESCOLHEM A JUVENTUS',
    subtitle: 'TRADIÇÃO, CAPRICHO E UM AMBIENTE FEITO PARA VOCÊ SE SENTIR EM CASA',
    cta: 'GARANTIR MEU HORÁRIO',
  },
  differentials: {
    title: 'OS 5 PILARES DO NOSSO ATENDIMENTO',
    cta: 'AGENDAR AGORA',
    items: [
      {
        number: '(01)',
        title: 'AMBIENTE EXCLUSIVO PARA HOMENS',
        description:
          'Espaço pensado para o conforto masculino, onde você conversa, relaxa e cuida do visual sem pressa',
      },
      {
        number: '(02)',
        title: 'CAPRICHO NO CABELO E NA BARBA',
        description:
          'Cada corte e cada desenho de barba seguem o formato do seu rosto e o caimento natural dos fios',
      },
      {
        number: '(03)',
        title: 'RESPONSABILIDADE E RESPEITO',
        description:
          'Nosso maior patrimônio é a confiança construída com cada cliente que passa pela cadeira',
      },
      {
        number: '(04)',
        title: 'PARA TODAS AS IDADES',
        description:
          'Do corte clássico ao estilo moderno, atendemos jovens, adultos e senhores com a mesma dedicação',
      },
      {
        number: '(05)',
        title: 'LOCALIZAÇÃO PRÁTICA EM PIRITUBA',
        description:
          'Fácil acesso na região de Pirituba, São Paulo, para encaixar seu cuidado pessoal na rotina',
      },
    ],
  },
  howItWorks: {
    eyebrow: 'SIMPLES E RÁPIDO',
    title: 'COMO FUNCIONA SEU ATENDIMENTO',
    steps: [
      {
        step: 'PASSO 01',
        title: 'ESCOLHA SEU HORÁRIO',
        description:
          'Preencha o formulário rápido nesta página ou chame pelo WhatsApp para reservar o melhor horário',
        cta: 'RESERVAR AGORA',
      },
      {
        step: 'PASSO 02',
        title: 'CONVERSE COM O BARBEIRO',
        description:
          'Avaliamos seu tipo de cabelo, barba e preferência para definir o corte ideal antes de começar',
        cta: 'CONHECER SERVIÇOS',
      },
      {
        step: 'PASSO 03',
        title: 'SAIA COM VISUAL RENOVADO',
        description:
          'Corte preciso, barba alinhada e acabamento limpo para você sair pronto para qualquer compromisso',
        cta: 'AGENDAR MEU HORÁRIO',
      },
    ],
  },
  comparator: {
    eyebrow: 'ANTES E DEPOIS',
    title: 'A CONVERSA QUE MUDA O RESULTADO',
    subtitle: 'AJUSTE O CONTROLE PARA COMPARAR O VISUAL',
    description:
      'Pequenos ajustes no contorno da barba e no caimento lateral fazem toda a diferença na harmonia do rosto',
  },
  metrics: {
    eyebrow: 'PRECISÃO EM CADA ETAPA',
    title: 'O QUE AVALIAMOS NO SEU CORTE E BARBA',
    points: [
      'Formato do rosto e proporção entre topo e laterais',
      'Direção de crescimento dos fios para evitar volume indesejado',
      'Simetria do desenho da barba e conforto da pele',
      'Praticidade para você manter o visual alinhado em casa',
    ],
    cards: [
      { label: 'ATENÇÃO AO DETALHE', value: '100%' },
      { label: 'FOCO NO SEU ESTILO', value: 'SOB MEDIDA' },
      { label: 'AMBIENTE MASCULINO', value: 'EXCLUSIVO' },
    ],
  },
  location: {
    title: 'ONDE ESTAMOS',
    unitTitle: 'PIRITUBA · SÃO PAULO',
    description:
      'Atendimento dedicado na região de Pirituba, com ambiente agradável e exclusivo para homens',
    cta: 'AGENDAR EM PIRITUBA',
  },
  scarcity: {
    title: 'PREFIRA NÃO DEIXAR PARA A ÚLTIMA HORA',
    description:
      'Os horários de fim de tarde e sábado costumam preencher rápido. Reserve o seu com antecedência e evite espera',
    cta: 'RESERVAR HORÁRIO',
  },
  faq: {
    title: 'PERGUNTAS FREQUENTES',
    cta: 'AINDA TEM DÚVIDAS? FALE CONOSCO',
    items: [
      {
        question: 'Preciso agendar horário ou posso ir direto?',
        answer:
          'Recomendamos agendar pelo formulário ou WhatsApp para garantir seu horário sem espera, principalmente nos finais de tarde e sábados',
      },
      {
        question: 'Quais serviços estão disponíveis na Juventus Barbearia?',
        answer:
          'Realizamos corte de cabelo masculino, barba completa, combo corte + barba e acabamento (pezinho)',
      },
      {
        question: 'A barbearia atende todas as idades?',
        answer:
          'Sim, atendemos homens de todas as idades, adaptando o estilo do corte e da barba ao gosto de cada cliente',
      },
      {
        question: 'Onde fica localizada a barbearia?',
        answer: 'Estamos localizados na região de Pirituba, em São Paulo - SP',
      },
    ],
  },
  finalCta: {
    title: 'PRONTO PARA CUIDAR DO SEU VISUAL COM QUEM ENTENDE?',
    description:
      'Preencha seus dados abaixo ou fale conosco para garantir seu horário na Juventus Barbearia',
  },
}

/* ============================================================================
   ARQUIVO DE CONFIGURAÇÃO — ANDRADE & MARTINELLI ASSOCIADOS
   ----------------------------------------------------------------------------
   Tudo que aparece na página vem deste arquivo: textos, cores, imagem,
   WhatsApp, campos do formulário, seções opcionais e destino dos leads.
   ========================================================================== */

/* ------------------------------ 1. MARCA -------------------------------- */
export const BRAND_NAME = 'Andrade & Martinelli Associados';
export const BRAND_SLOGAN = 'Advocacia Especializada em Direito Previdenciário';
export const BRAND_CITY = 'São Paulo';
export const LOGO_PATH = ''; // Ex.: '/img/logo.png' — vazio usa logotipo provisório
export const FAVICON_PATH = '/favicon.png';

/* ------------------------------ 2. WHATSAPP ----------------------------- */
// Somente números com DDI + DDD. Ex.: '5511999999999'
export const WHATSAPP_NUMBER = '5511999999999';

export const whatsapp = {
  messages: {
    header: 'Olá! Gostaria de agendar uma orientação jurídica com a {marca}.',
    schedule: 'Olá! Gostaria de agendar uma análise previdenciária na {marca}.',
    floating: 'Olá! Tenho dúvidas sobre direitos previdenciários e INSS.',
    mobileBar: 'Olá! Gostaria de falar com um advogado da {marca}.',
    formSuccess:
      'Olá! Me chamo {nome}. Preenchi o formulário no site da {marca}. Minha situação: {situacao}.',
  },
};

/* ------------------------------ 3. TEMA / CORES ------------------------- */
export const theme = {
  dark: '#0B192C',      // Azul marinho institucional
  primary: '#132A4A',   // Azul jurídico profundo
  accent: '#C59B27',    // Dourado clássico
  button: '#15803D',    // Verde sóbrio de conversão
  buttonHover: '#166534',
  text: '#1E293B',
  cardBg: '#FFFFFF',
};

/* ------------------------------ 4. CABEÇALHO ---------------------------- */
export const headerConfig = {
  showLogoText: true,
  showMenu: true,
  showWhatsAppButton: true,
  whatsAppButtonText: 'Agendar pelo WhatsApp',
  menuItems: [
    { label: 'Início', id: 'inicio' },
    { label: 'Como funciona', id: 'como-funciona' },
    { label: 'Dúvidas', id: 'duvidas' },
    { label: 'Contato', id: 'contato' },
  ],
};

/* ------------------------------ 5. HERO --------------------------------- */
export const HERO_IMAGE =
  'https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1067&fit=crop';
export const overlayColor = '#0B192C';
export const overlayOpacity = 0.20;

export const HERO_TITLE = {
  line1: 'Seus Direitos no INSS',
  line2: 'com segurança jurídica',
};

export const HERO_BADGE = `${BRAND_NAME} · ${BRAND_CITY}`;

export const HERO_ROTATING_PHRASES = [
  'Teve um benefício do INSS negado ou suspenso?',
  'Está com dúvidas sobre quando ou como se aposentar?',
  'Precisa de orientação sobre auxílio-doença ou invalidez?',
  'Busca esclarecimentos sobre pensão por morte ou LOAS/BPC?',
  'Quer analisar seu histórico de contribuições com segurança?',
  'Solicite uma análise jurídica do seu caso.',
];

export const HERO_SUBTITLE =
  'Atuação dedicada à defesa dos direitos previdenciários de trabalhadores, aposentados e pensionistas, com atendimento claro e ético.';

export const HERO_TRUST_BADGES = [
  'Análise individual do histórico contributivo',
  'Atendimento administrativo e judicial',
  'Transparência em todas as etapas',
];

/* ------------------------------ 6. FAIXA DE CONFIANÇA ------------------- */
export const TRUST_BAR_ITEMS = [
  { icon: 'clock', text: 'Atendimento ágil e claro' },
  { icon: 'clipboard', text: 'Análise do seu caso' },
  { icon: 'shield', text: 'Ética e sigilo profissional' },
  { icon: 'heart', text: 'Acompanhamento dedicado' },
];

/* ------------------------------ 7. FORMULÁRIO --------------------------- */
export interface FormFieldConfig {
  name: string;
  label: string;
  type: 'text' | 'tel' | 'email' | 'select' | 'textarea';
  required: boolean;
  placeholder?: string;
  options?: string[];
}

export const formConfig = {
  mode: 'native' as 'native' | 'embed',
  title: 'Solicite uma análise do seu caso',
  subtitle: 'Preencha os dados abaixo para conversar com nossa equipe jurídica.',
  submitText: 'Solicitar orientação jurídica',
  securityNote: 'Seus dados são tratados com sigilo e conforme a LGPD.',
  requireConsent: false,
  consentText: 'Concordo em receber contato do escritório para orientação jurídica.',
  fields: [
    {
      name: 'nome',
      label: 'Seu nome completo',
      type: 'text',
      required: true,
      placeholder: 'Ex.: José Roberto Almeida',
    },
    {
      name: 'telefone',
      label: 'WhatsApp com DDD',
      type: 'tel',
      required: true,
      placeholder: '(11) 99999-9999',
    },
    {
      name: 'email',
      label: 'E-mail (opcional)',
      type: 'email',
      required: false,
      placeholder: 'seuemail@exemplo.com',
    },
    {
      name: 'situacao',
      label: 'Qual é a sua situação?',
      type: 'select',
      required: true,
      placeholder: 'Selecione uma opção',
      options: [
        'Aposentadoria (idade, tempo ou especial)',
        'Auxílio-doença ou aposentadoria por invalidez',
        'Pensão por morte',
        'Benefício assistencial (LOAS / BPC)',
        'Preciso de Orientação',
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

/* ------------------------------ 8. DESTINO DOS LEADS -------------------- */
export const leadDestination = {
  type: 'whatsappOnly' as 'webhook' | 'googleSheets' | 'hubspot' | 'whatsappOnly',
  webhookUrl: '',
  googleSheetsUrl: '',
  hubspotPortalId: '',
  hubspotFormGuid: '',
};

/* ------------------------------ 9. SEÇÕES OPCIONAIS --------------------- */
export const howItWorksSection = {
  enabled: true,
  title: 'Como funciona o atendimento',
  subtitle: 'Um fluxo organizado para analisar sua documentação e orientar o melhor caminho jurídico.',
  steps: [
    {
      number: '1',
      icon: 'clipboard',
      title: 'Triagem inicial',
      description: 'Entendemos sua situação atual, benefícios solicitados ou negados pelo INSS.',
    },
    {
      number: '2',
      icon: 'scan',
      title: 'Análise documental',
      description: 'Verificação do CNIS, carteira de trabalho, laudos médicos e histórico de contribuições.',
    },
    {
      number: '3',
      icon: 'shield',
      title: 'Estratégia jurídica',
      description: 'Orientação clara sobre as possibilidades administrativas ou judiciais cabíveis.',
    },
    {
      number: '4',
      icon: 'smile',
      title: 'Acompanhamento',
      description: 'Condução do processo com informação transparente sobre cada movimentação.',
    },
  ],
};

export const faqSection = {
  enabled: true,
  title: 'Dúvidas frequentes',
  subtitle: 'Esclarecimentos gerais sobre benefícios previdenciários e atendimento.',
  items: [
    {
      question: 'Tive o benefício negado pelo INSS. Ainda posso recorrer?',
      answer:
        'Sim. Dependendo do motivo da negativa, é possível analisar a documentação para avaliar a viabilidade de recurso administrativo ou ação judicial, respeitando os prazos legais.',
    },
    {
      question: 'Quais documentos são importantes para a análise de aposentadoria?',
      answer:
        'Em geral, documentos pessoais, extrato do CNIS (disponível no Meu INSS), carteiras de trabalho e eventuais comprovantes de atividade especial ou rural.',
    },
    {
      question: 'Como funciona o auxílio-doença e a aposentadoria por invalidez?',
      answer:
        'São benefícios por incapacidade destinados a segurados que, por motivo de saúde, ficam temporária ou permanentemente impossibilitados de trabalhar, mediante avaliação pericial.',
    },
    {
      question: 'Quem tem direito ao LOAS / BPC?',
      answer:
        'O Benefício de Prestação Continuada é destinado a idosos com 65 anos ou mais ou pessoas com deficiência de qualquer idade que comprovem baixa renda familiar, conforme critérios legais.',
    },
    {
      question: 'O atendimento pode ser feito à distância?',
      answer:
        'Sim. A análise inicial e o envio de documentos podem ser realizados de forma digital, facilitando o atendimento para trabalhadores, aposentados e pensionistas.',
    },
  ],
};

export const contactSection = {
  enabled: true,
  title: 'Contato e localização',
  address: 'Av. Paulista, 1000 — Bela Vista, São Paulo - SP (Endereço provisório)',
  hours: 'Segunda a Sexta: 09h00 às 18h00',
  phone: '(11) 99999-9999',
  email: 'contato@andrademartinelli.adv.br',
  mapEmbedUrl: '',
};

/* ------------------------------ 10. RODAPÉ & PRIVACIDADE ---------------- */
export const footerConfig = {
  cnpj: '',
  professionalReg: 'OAB/SP (Informar número de inscrição)',
  social: {
    instagram: '',
    facebook: '',
    youtube: '',
  },
  privacyText:
    'Em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018) e com o sigilo profissional da advocacia, as informações enviadas neste formulário são utilizadas exclusivamente para contato e análise preliminar do caso pelo escritório Andrade & Martinelli Associados.',
};

/* ------------------------------ 11. CONVERSÃO & RASTREAMENTO ------------ */
export const floatingWhatsApp = {
  enabled: true,
  bubbleText: 'Fale com a gente',
};

export const mobileBarConfig = {
  enabled: true,
  text: 'Falar com advogado',
};

export const tracking = {
  metaPixelId: '',
  googleTagId: '',
  requireConsent: false,
};

export const SEO = {
  title: `${BRAND_NAME} — ${BRAND_SLOGAN}`,
  description:
    'Advocacia especializada em Direito Previdenciário: aposentadoria, pensão por morte, auxílio-doença, LOAS/BPC e benefícios do INSS.',
  image: HERO_IMAGE,
  canonicalUrl: '',
};

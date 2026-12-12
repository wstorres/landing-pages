/* ============================================================================
   ARQUIVO DE CONFIGURAÇÃO — CARDOSO ELETRICISTA
   ----------------------------------------------------------------------------
   Tudo que aparece na página vem deste arquivo: textos, cores, imagem,
   WhatsApp, campos do formulário, seções opcionais e destino dos leads.
   ========================================================================== */

/* ------------------------------ 1. MARCA -------------------------------- */
export const BRAND_NAME = 'Cardoso Eletricista';
export const BRAND_SLOGAN = 'Confiança e respeito é nosso compromisso!';
export const BRAND_CITY = 'São Paulo';
export const LOGO_PATH = ''; // Ex.: '/img/logo.png' — vazio usa logotipo provisório
export const FAVICON_PATH = '/favicon.png';

/* ------------------------------ 2. WHATSAPP ----------------------------- */
// Somente números com DDI + DDD. Ex.: '5511999999999'
export const WHATSAPP_NUMBER = '5511999999999';

export const whatsapp = {
  messages: {
    header: 'Olá! Vim pelo site da {marca} e gostaria de solicitar um orçamento elétrico.',
    schedule: 'Olá! Gostaria de agendar uma visita técnica com a {marca}.',
    floating: 'Olá! Precisa de eletricista para instalação, reparo ou manutenção?',
    mobileBar: 'Olá! Gostaria de falar com a {marca}.',
    formSuccess:
      'Olá! Me chamo {nome}. Preenchi o formulário no site da {marca}. Serviço: {situacao}.',
  },
};

/* ------------------------------ 3. TEMA / CORES ------------------------- */
export const theme = {
  dark: '#0F172A',      // Azul-aço escuro
  primary: '#1E293B',   // Ardósia profissional
  accent: '#EAB308',    // Amarelo energia
  button: '#059669',    // Esmeralda de conversão
  buttonHover: '#047857',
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
    { label: 'Quem somos', id: 'quem-somos' },
    { label: 'Como funciona', id: 'como-funciona' },
    { label: 'Dúvidas', id: 'duvidas' },
    { label: 'Contato', id: 'contato' },
  ],
};

/* ------------------------------ 5. HERO --------------------------------- */
export const HERO_IMAGE =
  'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1067&fit=crop';
export const overlayColor = '#0F172A';
export const overlayOpacity = 0.70;

export const HERO_TITLE = {
  line1: 'Eletricista ',
  line2: 'Responsabilidade e Confiança',
};

export const HERO_BADGE = `${BRAND_NAME} · ${BRAND_CITY}`;

export const HERO_ROTATING_PHRASES = [
  'Disjuntor desarmando ou cheiro de fio queimado?',
  'Precisa instalar ar-condicionado, chuveiro ou tomadas novas?',
  'Quer instalar portão elétrico, câmeras de segurança ou ventilador de teto?',
  'Fiação antiga colocando seu imóvel em risco de curto-circuito?',
  'Precisa de manutenção elétrica residencial, comercial ou industrial?',
  'Peça seu orçamento agora e resolva com segurança!',
];

export const HERO_SUBTITLE =
  'Instalações elétricas, reparos e manutenção preventiva e corretiva para residências, comércios e indústrias, com atendimento ágil e seguro.';

export const HERO_TRUST_BADGES = [
  'Atendimento residencial e industrial',
  'Serviço limpo e organizado',
  'Orçamento claro antes de executar',
  'Qualidade comprovada pelos nossos clientes',
];

/* ------------------------------ 6. FAIXA DE CONFIANÇA ------------------- */
export const TRUST_BAR_ITEMS = [
  { icon: 'clock', text: 'Atendimento rápido' },
  { icon: 'clipboard', text: 'Diagnóstico preciso' },
  { icon: 'shield', text: 'Segurança nas instalações' },
  { icon: 'heart', text: 'Respeito ao seu imóvel' },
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
  title: 'Solicite seu orçamento',
  subtitle: 'Preencha em 30 segundos. Retornamos pelo WhatsApp.',
  submitText: 'Solicitar orçamento pelo WhatsApp',
  securityNote: 'Seus dados estão protegidos conforme a LGPD.',
  requireConsent: false,
  consentText: 'Concordo em receber contato para orçamento.',
  fields: [
    {
      name: 'nome',
      label: 'Seu nome completo',
      type: 'text',
      required: true,
      placeholder: 'Ex.: Roberto Cardoso',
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
      label: 'Qual serviço você precisa?',
      type: 'select',
      required: true,
      placeholder: 'Selecione uma opção',
      options: [
        'Instalação de ar-condicionado / circuito dedicado',
        'Chuveiro, tomadas, interruptores ou ventilador de teto',
        'Portão elétrico ou câmeras de segurança',
        'Quadro de disjuntores / curto-circuito / reparo urgente',
        'Manutenção elétrica comercial ou industrial',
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
export const aboutSection = {
  enabled: true,
  title: 'Quem somos',
  subtitle: 'Compromisso com segurança, respeito e qualidade em cada atendimento.',
  description:
    'A Cardoso Eletricista atua na realização de instalações elétricas, reparos e manutenção para imóveis residenciais, comerciais e industriais. Nosso trabalho é pautado pela transparência no orçamento, organização durante a execução e atenção às normas de segurança.',
  highlights: [
    {
      title: 'Atendimento transparente',
      description: 'Explicamos o problema e apresentamos o orçamento antes de iniciar o serviço.',
    },
    {
      title: 'Foco em segurança',
      description: 'Cuidados técnicos para proteger sua família, seu imóvel e seus equipamentos.',
    },
    {
      title: 'Versatilidade',
      description: 'Soluções para residências, comércios e ambientes industriais.',
    },
  ],
};

export const howItWorksSection = {
  enabled: true,
  title: 'Como funciona o atendimento',
  subtitle: 'Do contato inicial à execução do serviço, com transparência e organização.',
  steps: [
    {
      number: '1',
      icon: 'clipboard',
      title: 'Contato rápido',
      description: 'Você informa o serviço ou problema elétrico pelo formulário ou WhatsApp.',
    },
    {
      number: '2',
      icon: 'scan',
      title: 'Avaliação técnica',
      description: 'Analisamos a necessidade do imóvel e indicamos a solução mais segura.',
    },
    {
      number: '3',
      icon: 'shield',
      title: 'Execução segura',
      description: 'Realizamos a instalação ou reparo seguindo normas técnicas de segurança.',
    },
    {
      number: '4',
      icon: 'smile',
      title: 'Testes e entrega',
      description: 'Testamos todo o funcionamento antes de finalizar e deixamos o local limpo.',
    },
  ],
};

export const faqSection = {
  enabled: true,
  title: 'Dúvidas frequentes',
  subtitle: 'Principais perguntas sobre instalações, reparos e manutenção elétrica.',
  items: [
    {
      question: 'Vocês atendem residências, comércios e indústrias?',
      answer:
        'Sim. Realizamos desde pequenos reparos residenciais (chuveiros, tomadas, ventiladores de teto) até instalações comerciais e manutenção elétrica industrial.',
    },
    {
      question: 'Fazem instalação elétrica para ar-condicionado e portão elétrico?',
      answer:
        'Sim. Preparamos o circuito dedicado com disjuntor adequado para ar-condicionado, além de alimentação elétrica para portões automáticos e câmeras de segurança.',
    },
    {
      question: 'O disjuntor fica desarmando com frequência. O que pode ser?',
      answer:
        'Pode ser sobrecarga no circuito, disjuntor desgastado ou fuga de corrente. Fazemos a medição e identificação da causa para corrigir com segurança.',
    },
    {
      question: 'Como funciona o orçamento?',
      answer:
        'Após entender o serviço pelo WhatsApp ou visita técnica, passamos o valor de forma clara antes de iniciar qualquer trabalho.',
    },
  ],
};

export const contactSection = {
  enabled: true,
  title: 'Contato e atendimento',
  address: 'São Paulo e Região (Endereço provisório)',
  hours: 'Segunda a Sábado: 08h00 às 19h00',
  phone: '(11) 99999-9999',
  email: 'contato@cardosoeletricista.com.br',
  mapEmbedUrl: '',
};

/* ------------------------------ 10. RODAPÉ & PRIVACIDADE ---------------- */
export const footerConfig = {
  cnpj: '',
  professionalReg: '',
  social: {
    instagram: '',
    facebook: '',
    youtube: '',
  },
  privacyText:
    'Em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018), os dados informados neste formulário são utilizados exclusivamente para contato e elaboração de orçamento pela Cardoso Eletricista.',
};

/* ------------------------------ 11. CONVERSÃO & RASTREAMENTO ------------ */
export const floatingWhatsApp = {
  enabled: true,
  bubbleText: 'Fale com a gente',
};

export const mobileBarConfig = {
  enabled: true,
  text: 'Pedir orçamento',
};

export const tracking = {
  metaPixelId: '',
  googleTagId: '',
  requireConsent: false,
};

export const SEO = {
  title: `${BRAND_NAME} — ${BRAND_SLOGAN}`,
  description:
    'Instalações elétricas, reparos e manutenção residencial, comercial e industrial em São Paulo.',
  image: HERO_IMAGE,
  canonicalUrl: '',
};

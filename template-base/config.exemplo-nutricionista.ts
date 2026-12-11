/* ============================================================================
   EXEMPLO — MESMO TEMPLATE PARA OUTRO NICHO
   ----------------------------------------------------------------------------
   Este arquivo NÃO é usado pela página. É um exemplo mostrando que, trocando
   só o src/config.ts, o mesmo site vira uma landing page de outro negócio
   (aqui: uma nutricionista). Para usar: copie os valores abaixo para o
   src/config.ts e ajuste do seu jeito.
   ========================================================================== */

export const BRAND_NAME = 'Ana Nutrição';
export const BRAND_CITY = 'Campinas';

export const LOGO_PATH = '/logo.png'; // arquivo dentro da pasta "public"
export const FAVICON_PATH = '/favicon.png';

export const WHATSAPP_NUMBER = '5519999998888';
export const WHATSAPP_MESSAGE_TEMPLATE =
  'Olá! Me chamo {nome}. Quero agendar uma avaliação. Meu objetivo: {situacao}.';
export const CONTACT_EMAIL = 'contato@ananutricao.com.br';
export const CONTACT_PHONE = '(19) 99999-8888';

export const COLORS = {
  primary: '#14532D',     // verde-escuro
  accent: '#4ADE80',      // verde-claro
  button: '#FACC15',      // amarelo
  buttonHover: '#FDE047',
  dark: '#052E16',
};

export const HERO_IMAGE = '/minha-foto.jpg'; // arquivo dentro da pasta "public"

export const HERO_TITLE = { line1: 'Emagreça com', line2: 'saúde' };
export const HERO_BADGE = 'Ana Nutrição · Campinas';
export const HERO_SUBTITLE =
  'Plano alimentar personalizado, sem dieta maluca e com acompanhamento de verdade.';

export const ROTATING_PHRASES = [
  'Já tentou de tudo e não emagrece?',
  'Seu peso volta sempre que você para a dieta?',
  'Falta de tempo para comer bem?',
  'Diabetes ou colesterol altos?',
  'Quer mais energia no dia a dia?',
  'Emagreça de vez — com acompanhamento profissional.',
];

export const HERO_SEALS = ['Plano personalizado', 'Acompanhamento mensal', 'Sem dieta restritiva'];

export const TRUST_ITEMS = [
  'Agendamento rápido',
  'Avaliação completa',
  'Plano personalizado',
  'Acompanhamento contínuo',
];

export const FORM_TITLE = 'Agende sua avaliação';
export const FORM_SUBTITLE = 'Preencha em 30 segundos. A primeira conversa é grátis.';
export const FORM_BUTTON_TEXT = 'Quero agendar minha avaliação';
export const FORM_SELECT_LABEL = 'Qual é o seu objetivo?';

export const SITUACOES = [
  'Emagrecer com saúde',
  'Ganhar massa muscular',
  'Controlar diabetes ou colesterol',
  'Ter mais energia',
  'Nutrição esportiva',
  'Nutrição infantil',
  'Não sei, preciso de orientação',
];

export const EMAIL_ENABLED = true;
export const REQUIRED_FIELDS = { nome: true, telefone: true, situacao: true };

export const SUCCESS_MESSAGE = {
  title: 'Recebemos seu contato!',
  text: 'Vamos falar com você em breve para agendar.',
  whatsappButton: 'Continuar no WhatsApp',
};

export const FOOTER_TEXT =
  'Seus dados são tratados conforme a LGPD e usados apenas para contato sobre atendimento nutricional.';

export const SEO = {
  title: 'Ana Nutrição — Nutricionista em Campinas',
  description:
    'Emagreça com saúde com acompanhamento nutricional personalizado em Campinas. Agende sua avaliação, a primeira conversa é grátis.',
  image: '/minha-foto.jpg',
};

export const META_PIXEL_ID = '';
export const GOOGLE_TAG_ID = '';

export const LEAD_DESTINATION = {
  type: 'googleSheets' as const,
  webhookUrl: '',
  googleSheetsUrl: 'https://script.google.com/macros/s/XXXXX/exec',
  hubspotPortalId: '',
  hubspotFormGuid: '',
};

export const PRIVACY_URL = '/privacidade';

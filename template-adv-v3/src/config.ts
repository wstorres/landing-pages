import { previdenciarioLanding } from '@/landings/previdenciario';
import { civilLanding } from '@/landings/civil';
import { familiaLanding } from '@/landings/familia';
import type { LandingConfig } from '@/types/landing';

export const LP_ID = import.meta.env.VITE_LP_ID || 'template-adv-v2';
export const LEAD_API_URL = import.meta.env.VITE_LEAD_API_URL || '';

export const office = {
  // Preencha com os dados reais do escritório
  name: '',
  legalName: '',
  oabNumber: '',
  oabSection: '',
  city: 'São Paulo - SP',
  address: '',
  hours: 'Segunda a sexta, das 9h às 18h',
  email: '',
  whatsapp: '', // Ex.: 5511999999999
  gtmId: '', // Ex.: GTM-XXXXXXX (deixe vazio para não carregar o GTM)
  logoPath: '/img/logo-justica-verde.svg',
  faviconPath: '/img/logo-justica-verde.svg',
  social: {
    instagram: '',
    linkedin: '',
    facebook: '',
  },
  // Seção "Autoridade": cada número só aparece se preenchido; se todos vazios, a seção some.
  authority: {
    years: '', // Ex.: '12+'
    cases: '', // Ex.: '1.500+'
    googleRating: '', // Ex.: '4,9 ★'
    googleReviewsUrl: '', // Ex.: 'https://g.page/r/...'
  },
  // Bloco opcional "Quem vai cuidar do seu caso": só aparece se photoUrl estiver preenchido.
  team: {
    photoUrl: '',
    name: '',
    role: '',
    bio: '',
  },
  legalNotice:
    'Este site tem caráter informativo e não substitui a análise individual de cada caso. Seus dados são tratados conforme a LGPD (Lei 13.709/2018).',
};

export const topBar = {
  enabled: true,
  text: 'Atendimento online em todo o Brasil e presencial em São Paulo · Sigilo profissional',
};

export const defaultLanding: LandingConfig['slug'] = 'previdenciario';

export const landings: Record<LandingConfig['slug'], LandingConfig> = {
  previdenciario: previdenciarioLanding,
  civil: civilLanding,
  familia: familiaLanding,
};

export const theme = {
  dark: '#021218',
  primary: '#062028',
  accent: '#2CC990',
  accentText: '#0F7659',
  button: '#2CC990',
  buttonHover: '#22A877',
  text: '#1E293B',
  cardBg: '#FFFFFF',
  lightBg: '#F0F7F5',
};

export const whatsapp = {
  messages: {
    header: 'Olá! Gostaria de falar com a equipe de {marca} sobre {area}.',
    hero: 'Olá! Gostaria de orientação em {area} com {marca}.',
    floating: 'Olá! Preciso de orientação em {area}.',
    mobileBar: 'Olá! Gostaria de falar com um advogado sobre {area}.',
    finalCta: 'Olá! Gostaria de analisar meu caso em {area}.',
    quizSubmit:
      'Olá! Me chamo {nome}. Respondi ao questionário de {area} no site de {marca}:\n{respostas}',
  },
};

export const tracking = {
  gtmId: office.gtmId,
  ga4Id: '',
  googleAdsId: '',
  metaPixelId: '',
  requireConsent: false,
  enableRemarketing: false,
};

export const formConfig = {
  version: '3.0',
};

export const BRAND_NAME = office.name || 'Escritório de Advocacia';
export const WHATSAPP_NUMBER = office.whatsapp;

export function getPendingConfigFields(): string[] {
  const pending: string[] = [];
  if (!office.name.trim()) pending.push('office.name');
  if (!office.legalName.trim()) pending.push('office.legalName');
  if (!office.oabNumber.trim()) pending.push('office.oabNumber');
  if (!office.oabSection.trim()) pending.push('office.oabSection');
  if (!office.whatsapp.trim()) pending.push('office.whatsapp');
  if (!office.address.trim()) pending.push('office.address');
  if (!office.email.trim()) pending.push('office.email');
  return pending;
}

if (import.meta.env.DEV) {
  const pending = getPendingConfigFields();
  if (pending.length > 0) {
    console.warn(
      `[template-adv-v2] Campos pendentes em src/config.ts: ${pending.join(', ')}`
    );
  }
}

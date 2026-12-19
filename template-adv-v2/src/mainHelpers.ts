import { BRAND_NAME, contactSection, SEO, theme } from './config';

export { theme, SEO };

const cleanPhone = contactSection.phone.includes('(Informar)') ? '' : contactSection.phone;

export const CLINIC_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'LegalService',
  name: BRAND_NAME,
  ...(SEO.canonicalUrl ? { url: SEO.canonicalUrl } : {}),
  address: {
    '@type': 'PostalAddress',
    streetAddress: contactSection.address,
    addressLocality: 'São Paulo',
    addressRegion: 'SP',
    addressCountry: 'BR',
  },
  ...(cleanPhone ? { telephone: cleanPhone } : {}),
  openingHours: 'Mo-Fr 09:00-17:00',
};

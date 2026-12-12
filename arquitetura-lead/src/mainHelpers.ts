import { BRAND_NAME, contactSection, SEO, theme } from './config';

export { theme, SEO };

export const CLINIC_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: BRAND_NAME,
  address: {
    '@type': 'PostalAddress',
    streetAddress: contactSection.address,
  },
  telephone: contactSection.phone,
  openingHours: contactSection.hours,
};

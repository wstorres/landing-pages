import { BRAND_NAME, office, theme } from './config';

export { theme };

export function applyThemeCssVars(): void {
  const root = document.documentElement;
  root.style.setProperty('--color-dark', theme.dark);
  root.style.setProperty('--color-primary', theme.primary);
  root.style.setProperty('--color-accent', theme.accent);
  root.style.setProperty('--color-accent-text', theme.accentText);
  root.style.setProperty('--color-button', theme.button);
  root.style.setProperty('--color-button-hover', theme.buttonHover);
  root.style.setProperty('--color-text', theme.text);
  root.style.setProperty('--color-card-bg', theme.cardBg);
  root.style.setProperty('--color-light-bg', theme.lightBg);
}

export function injectJsonLd(): void {
  if (!office.name.trim()) return;
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: BRAND_NAME,
    address: office.address || undefined,
    email: office.email || undefined,
  });
  document.head.appendChild(script);
}

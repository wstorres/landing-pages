import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { SEO, CLINIC_SCHEMA } from './mainHelpers';
import { theme } from './config';

const root = document.documentElement;
root.style.setProperty('--cor-fundo-escuro', theme.dark);
root.style.setProperty('--cor-primaria', theme.primary);
root.style.setProperty('--cor-destaque', theme.accent);
root.style.setProperty('--cor-destaque-suave', theme.accent + '22');
root.style.setProperty('--cor-destaque-texto', theme.accentText);
root.style.setProperty('--cor-botao', theme.button);
root.style.setProperty('--cor-botao-hover', theme.buttonHover);
root.style.setProperty('--cor-fundo-claro', theme.lightBg);

document.title = SEO.title;

if (SEO.canonicalUrl) {
  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = SEO.canonicalUrl;
}

const jsonLdScript = document.createElement('script');
jsonLdScript.type = 'application/ld+json';
jsonLdScript.text = JSON.stringify(CLINIC_SCHEMA);
document.head.appendChild(jsonLdScript);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
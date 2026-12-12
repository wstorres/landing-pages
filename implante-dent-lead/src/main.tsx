import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { theme, SEO, CLINIC_SCHEMA } from './mainHelpers';

const root = document.documentElement;
root.style.setProperty('--cor-primaria', theme.primary);
root.style.setProperty('--cor-fundo-escuro', theme.dark);
root.style.setProperty('--cor-destaque', theme.accent);
root.style.setProperty('--cor-destaque-suave', theme.accent + '22');
root.style.setProperty('--cor-botao', theme.button);
root.style.setProperty('--cor-botao-hover', theme.buttonHover);

document.title = SEO.title;

const jsonLdScript = document.createElement('script');
jsonLdScript.type = 'application/ld+json';
jsonLdScript.text = JSON.stringify(CLINIC_SCHEMA);
document.head.appendChild(jsonLdScript);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

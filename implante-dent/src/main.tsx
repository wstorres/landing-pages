import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { COLORS, SEO } from './config';

const root = document.documentElement;
root.style.setProperty('--cor-primaria', COLORS.primary);
root.style.setProperty('--cor-destaque', COLORS.accent);
root.style.setProperty('--cor-destaque-suave', COLORS.accent + '1A');
root.style.setProperty('--cor-botao', COLORS.button);
root.style.setProperty('--cor-botao-hover', COLORS.buttonHover);
root.style.setProperty('--cor-fundo-escuro', COLORS.dark);

document.title = SEO.title;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

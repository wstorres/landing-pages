import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { THEME } from './config';

const root = document.documentElement;
root.style.setProperty('--cor-primaria', THEME.primary);
root.style.setProperty('--cor-fundo-escuro', THEME.dark);
root.style.setProperty('--cor-destaque', THEME.accent);
root.style.setProperty('--cor-destaque-suave', THEME.accent + '22');
root.style.setProperty('--cor-botao', THEME.button);
root.style.setProperty('--cor-botao-hover', THEME.buttonHover);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

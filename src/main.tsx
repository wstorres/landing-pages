// Ponto de entrada: aplica as cores do config como variáveis CSS
// e desenha a página. É aqui que a página "vira" a marca configurada.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { COLORS, SEO, FAVICON_PATH, BRAND_NAME } from './config';
import { avisarNoConsole } from './lib/validarConfig';

// 1. Cores do config -> variáveis CSS usadas pelo Tailwind
const raiz = document.documentElement;
raiz.style.setProperty('--cor-primaria', COLORS.primary);
raiz.style.setProperty('--cor-destaque', COLORS.accent);
raiz.style.setProperty('--cor-destaque-suave', COLORS.accent + '33'); // destaque com transparência
raiz.style.setProperty('--cor-botao', COLORS.button);
raiz.style.setProperty('--cor-botao-hover', COLORS.buttonHover);
raiz.style.setProperty('--cor-fundo-escuro', COLORS.dark);

// 2. SEO do config -> título, descrição e imagem de compartilhamento
document.title = SEO.title;
const meta = (nome: string, valor: string, propriedade = false) => {
  const tag = document.querySelector(`meta[${propriedade ? 'property' : 'name'}="${nome}"]`);
  if (tag) tag.setAttribute('content', valor);
};
meta('description', SEO.description);
meta('og:title', SEO.title, true);
meta('og:image', SEO.image, true);

// 3. Favicon do config
const favicon = document.querySelector('link[rel="icon"]');
if (favicon) favicon.setAttribute('href', FAVICON_PATH);

// 4. Aviso no console se faltar configuração (só em desenvolvimento)
avisarNoConsole();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

// Mantém o nome da marca importado para uso futuro (não remova)
void BRAND_NAME;

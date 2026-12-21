import type { Theme } from './theme-types';

export const theme: Theme = {
  // ===== CORES PRINCIPAIS =====
  dark: '#000000',        // Preto: header, rodapé e blocos escuros
  primary: '#241A18',     // Marrom secundário: faixas escuras e seção de contato
  accent: '#BC2E31',      // Vermelho de destaque (títulos, ícones, bordas, faixas)
  accentText: '#BC2E31',  // Vermelho para texto sobre fundo claro (contraste 5:1 sobre o creme)
  button: '#BC2E31',      // Cor de fundo dos botões principais
  buttonHover: '#9E2528', // Botão com o mouse em cima
  text: '#2A1D1B',        // Texto principal sobre fundo claro
  cardBg: '#FFFFFF',      // Fundo dos cards
  lightBg: '#F6F1E8',     // Creme: fundo claro alternado das seções

  // ===== FUNDO DO HERO =====
  heroFrom: '#FFFFFF',    // Início do degradê (canto superior esquerdo)
  heroVia: '#FFFFFF',     // Meio do degradê
  heroTo: '#FFFFFF',      // Fim do degradê (canto inferior direito)
  heroAngle: '135deg',    // Direção do degradê
  heroLight: true,        // Hero claro (remove glows escuros)
  heroTitle: '#2A1D1B',   // Marrom escuro: título, badge e botão secundário no hero
  heroSubtitle: '#5B4A44', // Marrom médio: subtítulo e lista de confiança no hero
  heroHighlight: '#BC2E31', // Vermelho de destaque: segunda linha do título no hero

  // ===== APOIO =====
  textMuted: '#5B4A44',     // Texto secundário nos cards e FAQ
  textOnDark: '#D2CBC3',    // Subtítulos sobre fundo escuro
  border: '#D5CFC7',        // Linhas divisórias e bordas dos cards
  accentSoft: '#EDE5D7',    // Fundo suave de caixas de aviso e ícones
  pillBg: '#3A2D2A',        // Fundo dos selos do hero
  pillBorder: '#463B37',    // Borda dos selos do hero
  whatsapp: '#25D366',      // Verde dos botões de WhatsApp
  whatsappHover: '#1EBE5D', // Verde do WhatsApp com mouse em cima
  logoColor: '#BC2E31',     // Cor do ícone da logo no header
 
};
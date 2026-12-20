import type { Theme } from './theme-types';

export const theme: Theme = {
  // ===== CORES PRINCIPAIS =====
  dark: '#011A21',        // Fundo escuro: header, rodapé, hero
  primary: '#0B373C',     // Verde-petróleo: faixas escuras e seção de contato
  accent: '#38C68B',      // Verde-menta de destaque (título do hero, ícones, bordas)
  accentText: '#025344',  // Verde-floresta para texto e títulos sobre fundo claro
  button: '#11876E',      // Cor de fundo dos botões principais
  buttonHover: '#0E6F5B', // Botão com o mouse em cima
  text: '#002C4E',        // Texto principal sobre fundo claro
  cardBg: '#FFFFFF',      // Fundo dos cards
  lightBg: '#F8F8F8',     // Fundo claro alternado das seções

  // ===== FUNDO DO HERO =====
  heroFrom: '#011A21',    // Início do degradê (canto superior esquerdo)
  heroVia: '#00171D',     // Meio do degradê
  heroTo: '#000E1B',      // Fim do degradê (canto inferior direito)
  heroAngle: '135deg',    // Direção do degradê

  // ===== APOIO =====
  textMuted: '#626C7A',     // Texto secundário nos cards e FAQ
  textOnDark: '#F8F8F8',    // Subtítulos sobre fundo escuro
  border: '#E3E8EA',        // Borda dos cards
  accentSoft: '#E6F4EF',    // Fundo suave dos ícones dos cards
  pillBg: '#042E36',        // Fundo dos selos do hero
  pillBorder: '#088269',    // Borda dos selos do hero
  whatsapp: '#1FA855',      // Verde dos botões de WhatsApp
  whatsappHover: '#178A45', // Verde do WhatsApp com mouse em cima
  logoColor: '#38C68B',     // Cor do ícone da logo no header
};
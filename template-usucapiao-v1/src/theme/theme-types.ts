export interface Theme {
  dark: string;
  primary: string;
  accent: string;
  accentText: string;
  button: string;
  buttonHover: string;
  text: string;
  cardBg: string;
  lightBg: string;
  heroFrom: string;
  heroVia: string;
  heroTo: string;
  heroAngle: string;
  textMuted: string;
  textOnDark: string;
  border: string;
  accentSoft: string;
  pillBg: string;
  pillBorder: string;
  whatsapp: string;
  whatsappHover: string;
  logoColor: string;
  heroLight?: boolean; // true = hero claro (texto escuro sobre fundo claro)
  heroTitle?: string; // Cor do título, badge e botão secundário no hero
  heroSubtitle?: string; // Cor do subtítulo e lista de confiança no hero
  heroHighlight?: string; // Cor da segunda linha de destaque do título no hero
}

export type ThemeName = 'institucional' | 'moderno' | 'liberty' | `petroleo`;
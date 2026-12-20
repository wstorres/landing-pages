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
}

export type ThemeName = 'institucional' | 'moderno' | 'liberty';
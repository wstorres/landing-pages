import type { Theme } from './theme-types';

export type { Theme };
export type ThemeName = string;

// Carrega sozinho todo arquivo theme-NOME.ts da pasta
const modules = import.meta.glob<{ theme?: Theme }>('./theme-*.ts', { eager: true });

export const themes: Record<string, Theme> = {};

for (const path in modules) {
  const name = path.replace('./theme-', '').replace('.ts', '');
  const loaded = modules[path].theme;
  if (name !== 'types' && loaded) themes[name] = loaded;
}
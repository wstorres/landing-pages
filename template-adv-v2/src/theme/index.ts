import type { Theme, ThemeName } from './theme-types';
import { theme as institucional } from './theme-institucional';
import { theme as moderno } from './theme-moderno';
import { theme as liberty } from './theme-liberty';

export type { Theme, ThemeName };

export const themes: Record<ThemeName, Theme> = {
  institucional,
  moderno,
  liberty,
};
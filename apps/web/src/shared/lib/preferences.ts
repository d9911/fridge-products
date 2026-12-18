import { createPersistentStore, oneOf } from './persistent-store';

export const THEMES = ['light', 'dark'] as const;
export type Theme = (typeof THEMES)[number];

const prefersDark = typeof matchMedia !== 'undefined' && matchMedia('(prefers-color-scheme: dark)').matches;

/** Saved in localStorage, so the choice survives a reload (TZ R8). */
export const themeStore = createPersistentStore<Theme>('fridge:theme', prefersDark ? 'dark' : 'light', oneOf(THEMES));

import { createPersistentStore, oneOf } from '@/shared/lib';

import { en } from './locales/en';
import { ru, type Dictionary, type MessageKey } from './locales/ru';

export const LOCALES = ['ru', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_NAMES = { ru: 'Русский', en: 'English' } as const satisfies Record<Locale, string>;

/** BCP 47 tags for dates and money. */
const INTL_TAG = { ru: 'ru-RU', en: 'en-US' } as const satisfies Record<Locale, string>;

/** Prices are stored in rubles. */
const CURRENCY = 'RUB';

const DICTIONARIES: Record<Locale, Dictionary> = { ru, en };

const browserLocale = typeof navigator === 'undefined' ? 'ru' : navigator.language.slice(0, 2);

export const localeStore = createPersistentStore<Locale>('fridge:locale', oneOf(LOCALES)(browserLocale) ? browserLocale : 'ru', oneOf(LOCALES));

export function translate(locale: Locale, key: MessageKey, vars?: Record<string, string | number>) {
  const text = DICTIONARIES[locale][key];
  return vars ? text.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? '')) : text;
}

export function useT() {
  const locale = localeStore.use();
  return (key: MessageKey, vars?: Record<string, string | number>) => translate(locale, key, vars);
}

export const useLocale = localeStore.use;

/** Locale-aware formatters for numbers, money and dates. */
export function useFormat() {
  const tag = INTL_TAG[localeStore.use()];
  return {
    number: (n: number) => new Intl.NumberFormat(tag, { maximumFractionDigits: 1 }).format(n),
    money: (n: number) => new Intl.NumberFormat(tag, { style: 'currency', currency: CURRENCY, maximumFractionDigits: 0 }).format(n),
    date: (d: Date | string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' }) =>
      new Intl.DateTimeFormat(tag, opts).format(typeof d === 'string' ? new Date(`${d.slice(0, 10)}T00:00`) : d),
  };
}

export type { MessageKey };

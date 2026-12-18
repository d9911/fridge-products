import { daysBetween } from '@/shared/lib';

import type { Freshness, Product, ProductFilter } from './types';

/** Days left at which a product counts as "expiring soon". */
export const SOON_DAYS = 3;

/** Days until expiry; null when there is no date. */
export const daysLeft = (expiresAt: string | null, today: Date) => (expiresAt ? daysBetween(today, expiresAt) : null);

export function freshness(expiresAt: string | null, today: Date): Freshness {
  const d = daysLeft(expiresAt, today);
  if (d === null) return 'unknown';
  if (d < 0) return 'expired';
  return d <= SOON_DAYS ? 'soon' : 'fresh';
}

export function filterProducts(products: readonly Product[], { q, categoryId, status }: ProductFilter, today: Date) {
  const needle = q.trim().toLocaleLowerCase();
  return products.filter((p) => {
    if (needle && !p.name.toLocaleLowerCase().includes(needle)) return false;
    if (categoryId !== null && p.categoryId !== categoryId) return false;
    const f = freshness(p.expiresAt, today);
    if (status === 'actual') return f !== 'expired';
    if (status === 'soon') return f === 'soon';
    if (status === 'expired') return f === 'expired';
    return true;
  });
}

/** Soonest expiry first; products without a date go last. */
export const byExpiry = (a: Product, b: Product) => (a.expiresAt ?? '9999').localeCompare(b.expiresAt ?? '9999');

import { addDays, toISODate } from '@/shared/lib';

import { freshness } from './freshness';

import type { Freshness, Product } from './types';

/** Days shown on the expiry timeline, starting today. */
export const TIMELINE_DAYS = 14;
/** Days shown on the intake chart, ending today. */
export const INTAKE_DAYS = 30;

export type DayCount = { date: string; count: number };

/** Every number of the dashboard comes from this one function, so the widgets never disagree. */
export function inventoryStats(products: readonly Product[], today: Date) {
  const byFreshness: Record<Freshness, number> = { fresh: 0, soon: 0, expired: 0, unknown: 0 };
  const categories = new Map<string, { id: number | null; name: string | null; count: number }>();
  const expiring = new Map<string, number>();
  const added = new Map<string, number>();
  let items = 0;
  let value = 0;

  for (const p of products) {
    const f = freshness(p.expiresAt, today);
    byFreshness[f] += 1;
    if (f === 'expired') continue;

    items += p.quantity;
    value += (p.price ?? 0) * p.quantity;
    const key = String(p.categoryId);
    const c = categories.get(key) ?? { id: p.categoryId, name: p.categoryName, count: 0 };
    c.count += 1;
    categories.set(key, c);
    if (p.expiresAt) expiring.set(p.expiresAt, (expiring.get(p.expiresAt) ?? 0) + 1);
  }
  for (const p of products) {
    const day = toISODate(new Date(p.createdAt));
    added.set(day, (added.get(day) ?? 0) + 1);
  }

  const days = (from: number, length: number, source: Map<string, number>): DayCount[] =>
    Array.from({ length }, (_, i) => {
      const date = toISODate(addDays(today, from + i));
      return { date, count: source.get(date) ?? 0 };
    });

  return {
    products: products.length,
    items,
    value,
    byFreshness,
    byCategory: [...categories.values()].sort((a, b) => b.count - a.count),
    timeline: days(0, TIMELINE_DAYS, expiring),
    intake: days(1 - INTAKE_DAYS, INTAKE_DAYS, added),
  };
}

export type InventoryStats = ReturnType<typeof inventoryStats>;

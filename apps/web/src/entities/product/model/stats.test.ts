import { describe, expect, test } from 'vitest';

import { filterProducts, freshness } from './freshness';
import { inventoryStats } from './stats';

import type { Product } from './types';

const today = new Date(2026, 11, 18, 15, 30);

const product = (over: Partial<Product>): Product => ({
  id: 1,
  name: 'Milk',
  description: null,
  image: null,
  quantity: 1,
  price: 100,
  expiresAt: null,
  createdAt: '2026-12-18T10:00:00',
  categoryId: 1,
  categoryName: 'dairy',
  ownerId: 1,
  ownerName: 'A',
  canManage: true,
  ...over,
});

describe('freshness', () => {
  test('splits by days left', () => {
    expect(freshness('2026-12-17', today)).toBe('expired');
    expect(freshness('2026-12-18', today)).toBe('soon');
    expect(freshness('2026-12-21', today)).toBe('soon');
    expect(freshness('2026-12-22', today)).toBe('fresh');
    expect(freshness(null, today)).toBe('unknown');
  });

  test('"actual" hides spoiled food, search ignores case', () => {
    const list = [product({ id: 1, expiresAt: '2026-12-01' }), product({ id: 2, name: 'Cheese', expiresAt: '2026-12-30' })];
    expect(filterProducts(list, { q: '', categoryId: null, status: 'actual' }, today).map((p) => p.id)).toEqual([2]);
    expect(filterProducts(list, { q: 'CHEE', categoryId: null, status: 'all' }, today).map((p) => p.id)).toEqual([2]);
  });
});

describe('inventoryStats', () => {
  test('counts stock without spoiled products', () => {
    const s = inventoryStats(
      [
        product({ quantity: 2, price: 50, expiresAt: '2026-12-19' }),
        product({ quantity: 5, price: 10, expiresAt: '2026-12-10', categoryId: 2 }),
        product({ quantity: 1, price: null, categoryId: 2, categoryName: 'other' }),
      ],
      today,
    );
    expect(s.items).toBe(3);
    expect(s.value).toBe(100);
    expect(s.byFreshness).toEqual({ fresh: 0, soon: 1, expired: 1, unknown: 1 });
    expect(s.byCategory.map((c) => c.count)).toEqual([1, 1]);
    expect(s.timeline[1]).toEqual({ date: '2026-12-19', count: 1 });
    expect(s.intake.at(-1)).toEqual({ date: '2026-12-18', count: 3 });
  });
});

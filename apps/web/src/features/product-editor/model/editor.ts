import { useSyncExternalStore } from 'react';

import type { Product } from '@/entities/product';

/** closed | creating a new product | editing one. One dialog for the whole app. */
type State = { open: false } | { open: true; product: Product | null };

let state: State = { open: false };
const listeners = new Set<() => void>();
const emit = (next: State) => {
  state = next;
  listeners.forEach((l) => l());
};

export const openProductEditor = (product: Product | null = null) => emit({ open: true, product });
export const closeProductEditor = () => emit({ open: false });

export const useProductEditor = () =>
  useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
  );

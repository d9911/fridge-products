export type Product = {
  id: number;
  name: string;
  description: string | null;
  image: string | null;
  quantity: number;
  price: number | null;
  /** YYYY-MM-DD or null when the product has no date. */
  expiresAt: string | null;
  createdAt: string;
  categoryId: number | null;
  categoryName: string | null;
  ownerId: number | null;
  ownerName: string | null;
  /** The server says whether you may edit and eat it (your own, or you are the admin). */
  canManage: boolean;
};

export const FRESHNESS = ['fresh', 'soon', 'expired', 'unknown'] as const;
export type Freshness = (typeof FRESHNESS)[number];

/** Status filter of the products list. "actual" hides spoiled food (TZ R9). */
export const STATUS_FILTERS = ['actual', 'soon', 'expired', 'all'] as const;
export type StatusFilter = (typeof STATUS_FILTERS)[number];

export type ProductFilter = { q: string; categoryId: number | null; status: StatusFilter };

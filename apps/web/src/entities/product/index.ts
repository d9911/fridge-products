export { useCreateProduct, useEatProduct, useProducts, useUpdateProduct } from './api/products';
export { byExpiry, daysLeft, filterProducts, freshness, SOON_DAYS } from './model/freshness';
export { INTAKE_DAYS, inventoryStats, TIMELINE_DAYS, type DayCount, type InventoryStats } from './model/stats';
export { FRESHNESS, STATUS_FILTERS, type Freshness, type Product, type ProductFilter, type StatusFilter } from './model/types';
export { FreshnessBadge } from './ui/FreshnessBadge';
export { ProductThumb } from './ui/ProductThumb';

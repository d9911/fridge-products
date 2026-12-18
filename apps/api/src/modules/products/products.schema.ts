import { z } from 'zod';

// Multipart fields arrive as strings; an empty field means "not set".
const blank = (v: unknown) => (v === '' || v === 'null' ? null : v);
const optional = <T extends z.ZodType>(schema: T) => z.preprocess(blank, schema.nullable().optional());

export const ProductId = z.object({ id: z.coerce.number().int().positive() });

export const ProductQuery = z.object({
  q: z.string().trim().max(100).optional(),
  category: z.coerce.number().int().positive().optional(),
});

export const ProductFields = z.object({
  name: z.string().trim().min(1).max(100),
  description: optional(z.string().trim().max(255)),
  categoryId: optional(z.coerce.number().int().positive()),
  expiresAt: optional(z.iso.date()),
  quantity: z.preprocess(blank, z.coerce.number().int().min(1).max(999).optional()),
  price: optional(z.coerce.number().min(0).max(1_000_000)),
});

export const ProductPatch = ProductFields.partial();

/** API field → column. The schema keeps the original column names. */
export const COLUMN_OF = {
  name: 'name',
  description: 'describe',
  categoryId: 'category_id',
  expiresAt: 'expires_at',
  quantity: 'quantity',
  price: 'price',
} as const satisfies Record<keyof z.infer<typeof ProductFields>, string>;

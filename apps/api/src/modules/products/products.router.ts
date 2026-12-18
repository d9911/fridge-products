import { Router } from 'express';

import { db } from '../../db/pool.js';
import { HttpError } from '../../lib/errors.js';
import { currentUserId, isAdmin, requireAuth } from '../../lib/session.js';
import { imageUpload, imageUrl, removeImage } from '../../lib/upload.js';

import { COLUMN_OF, ProductFields, ProductId, ProductPatch, ProductQuery } from './products.schema.js';

import type { ErrorRequestHandler, Request } from 'express';

// canManage is decided here, so the UI shows buttons only on your own products (TZ R6).
const SELECT = `
  SELECT p.id, p.name, p.describe AS description, p.img AS image, p.quantity, p.price,
         to_char(p.expires_at, 'YYYY-MM-DD') AS "expiresAt", p."createdAt",
         p.category_id AS "categoryId", c.name AS "categoryName",
         p.user_id AS "ownerId", u.name AS "ownerName",
         (p.user_id = $1 OR $2::boolean) AS "canManage"
  FROM "Products" p
  LEFT JOIN "Categories" c ON c.id = p.category_id
  LEFT JOIN "Users" u ON u.id = p.user_id`;

const viewer = (req: Request) => [currentUserId(req), isAdmin(currentUserId(req))] as const;

async function findOne(req: Request, id: number) {
  const { rows } = await db().query(`${SELECT} WHERE p.id = $3`, [...viewer(req), id]);
  return rows[0];
}

/** Server-side ownership check (TZ R7): a known id is not enough to eat someone else's food. */
async function assertCanManage(req: Request, id: number) {
  const { rows } = await db().query<{ user_id: number | null; img: string | null }>('SELECT user_id, img FROM "Products" WHERE id = $1', [id]);
  const row = rows[0];
  if (!row) throw new HttpError(404, 'Product not found');
  if (row.user_id !== currentUserId(req) && !isAdmin(currentUserId(req))) throw new HttpError(403, 'This is not your product');
  return row;
}

/** A rejected request must not leave its photo behind. */
const dropUploadOnError: ErrorRequestHandler = (err, req, _res, next) => {
  void removeImage(imageUrl(req.file)).finally(() => next(err));
};

export const productsRouter = Router()
  .use(requireAuth)
  .get('/', async (req, res) => {
    const { q, category } = ProductQuery.parse(req.query);
    const { rows } = await db().query(
      `${SELECT}
       WHERE ($3::text IS NULL OR p.name ILIKE '%' || $3 || '%')
         AND ($4::int IS NULL OR p.category_id = $4)
       ORDER BY p."createdAt" DESC`,
      [...viewer(req), q || null, category ?? null],
    );
    res.json(rows);
  })
  .post('/', imageUpload, async (req, res) => {
    const f = ProductFields.parse(req.body);
    const { rows } = await db().query<{ id: number }>(
      `INSERT INTO "Products" (name, describe, category_id, expires_at, quantity, price, img, user_id, "createdAt", "updatedAt")
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, now(), now()) RETURNING id`,
      [
        f.name,
        f.description ?? null,
        f.categoryId ?? null,
        f.expiresAt ?? null,
        f.quantity ?? 1,
        f.price ?? null,
        imageUrl(req.file) ?? null,
        currentUserId(req),
      ],
    );
    res.status(201).json(await findOne(req, rows[0]!.id));
  })
  .patch('/:id', imageUpload, async (req, res) => {
    const { id } = ProductId.parse(req.params);
    const current = await assertCanManage(req, id);
    const patch = ProductPatch.parse(req.body ?? {});
    const image = imageUrl(req.file);

    const sets: string[] = [];
    const values: unknown[] = [id];
    for (const [key, value] of Object.entries(patch)) {
      if (value === undefined) continue;
      values.push(value);
      sets.push(`${COLUMN_OF[key as keyof typeof COLUMN_OF]} = $${values.length}`);
    }
    if (image) {
      values.push(image);
      sets.push(`img = $${values.length}`);
    }
    if (sets.length) await db().query(`UPDATE "Products" SET ${sets.join(', ')}, "updatedAt" = now() WHERE id = $1`, values);
    if (image) await removeImage(current.img);
    res.json(await findOne(req, id));
  })
  .delete('/:id', async (req, res) => {
    const { id } = ProductId.parse(req.params);
    const { img } = await assertCanManage(req, id);
    await db().query('DELETE FROM "Products" WHERE id = $1', [id]);
    await removeImage(img);
    res.sendStatus(204);
  })
  .use(dropUploadOnError);

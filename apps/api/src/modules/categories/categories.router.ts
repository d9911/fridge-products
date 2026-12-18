import { Router } from 'express';

import { db } from '../../db/pool.js';
import { requireAuth } from '../../lib/session.js';

export const categoriesRouter = Router().get('/', requireAuth, async (_req, res) => {
  const { rows } = await db().query('SELECT id, name FROM "Categories" ORDER BY id');
  res.json(rows);
});

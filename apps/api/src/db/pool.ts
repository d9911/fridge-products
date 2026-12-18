import pg from 'pg';

import { env } from '../config.js';
import { HttpError } from '../lib/errors.js';

// DECIMAL comes back as a string by default; prices are small, a JS number is exact enough.
pg.types.setTypeParser(pg.types.builtins.NUMERIC, (v) => Number(v));

export const pool = env.DATABASE_URL ? new pg.Pool({ connectionString: env.DATABASE_URL }) : null;

export function db() {
  if (!pool) throw new HttpError(503, 'Database is not configured (DATABASE_URL)');
  return pool;
}

export const closeDb = async () => {
  await pool?.end();
};

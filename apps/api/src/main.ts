import { app } from './app.js';
import { env } from './config.js';
import { closeDb, pool } from './db/pool.js';

if (!pool) console.warn('DATABASE_URL is not set: only /api/health works');

const server = app.listen(env.PORT, () => console.log(`API listening on http://localhost:${env.PORT}`));

for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.once(signal, () => {
    server.close(() => void closeDb().finally(() => process.exit(0)));
  });
}

// All settings come from the environment; .env is read by `node --env-file`.
const DEV_SECRET = 'dev-only-legacy-secret-change-me';

const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: Number(process.env.PORT) || 3005,
  DATABASE_URL: process.env.DATABASE_URL || '',
  SESSION_SECRET: process.env.SESSION_SECRET || DEV_SECRET,
  COOKIE_SECURE: process.env.COOKIE_SECURE === 'true',
  SALT_ROUNDS: Number(process.env.SALT_ROUNDS) || 10,
  /** Shared with apps/api, so photos show up in both apps. */
  UPLOAD_DIR: process.env.UPLOAD_DIR || '../api/uploads',
};

if (env.NODE_ENV === 'production' && env.SESSION_SECRET === DEV_SECRET) {
  throw new Error('Set SESSION_SECRET in production');
}

module.exports = {
  env,
  /** The seeded admin (first user) may edit and eat any product. */
  ADMIN_USER_ID: 1,
  /** Session cookie lifetime, ms (one day, as in 2022). */
  SESSION_MAX_AGE_MS: 24 * 60 * 60 * 1000,
  /** Days left at which a product counts as "expiring soon". */
  SOON_DAYS: 3,
  /** Largest accepted product photo, bytes (5 MB). */
  MAX_IMAGE_BYTES: 5 * 1024 * 1024,
  /** Same URL prefix as the API, so both apps read the same image paths. */
  UPLOADS_URL: '/api/uploads',
};

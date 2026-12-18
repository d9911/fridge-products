import { z } from 'zod';

const DEV_SESSION_SECRET = 'dev-only-session-secret-change-me';

const Env = z
  .object({
    NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
    PORT: z.coerce.number().int().default(3004),
    DATABASE_URL: z.string().url().optional(),
    CORS_ORIGIN: z.string().default('http://localhost:5174'),
    SESSION_SECRET: z.string().min(16).default(DEV_SESSION_SECRET),
    /** true only behind HTTPS: the browser drops secure cookies on plain http. */
    COOKIE_SECURE: z.stringbool().default(false),
    SALT_ROUNDS: z.coerce.number().int().min(8).max(15).default(10),
    /** smtp(s)://user:pass@host:port. Empty: welcome emails are skipped. */
    SMTP_URL: z.string().url().optional(),
    MAIL_FROM: z.string().default('Fridge <no-reply@fridge.local>'),
    UPLOAD_DIR: z.string().default('uploads'),
  })
  .refine((e) => e.NODE_ENV !== 'production' || e.SESSION_SECRET !== DEV_SESSION_SECRET, {
    message: 'Set SESSION_SECRET in production',
    path: ['SESSION_SECRET'],
  });

// An empty line in .env (SMTP_URL=) means "not set", not an empty value.
const defined = Object.fromEntries(Object.entries(process.env).filter(([, v]) => v !== ''));

export const env = Env.parse(defined);

/** The seeded admin (first user) may edit and eat any product. */
export const ADMIN_USER_ID = 1;

/** Session cookie lifetime, ms (one day, as before). */
export const SESSION_MAX_AGE_MS = 24 * 60 * 60 * 1000;

/** Largest accepted product photo, bytes (5 MB). */
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

/** Public URL prefix of uploaded photos. */
export const UPLOADS_URL = '/api/uploads';

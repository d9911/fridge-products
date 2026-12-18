import connectPg from 'connect-pg-simple';
import session from 'express-session';

import { ADMIN_USER_ID, env, SESSION_MAX_AGE_MS } from '../config.js';
import { pool } from '../db/pool.js';

import { HttpError } from './errors.js';

import type { RequestHandler } from 'express';

declare module 'express-session' {
  interface SessionData {
    userId: number;
    name: string;
  }
}

// Sessions live in Postgres; without a database (tests) the memory store is enough.
const PgStore = connectPg(session);

export const sessionMiddleware = session({
  name: 'auth',
  secret: env.SESSION_SECRET,
  store: pool ? new PgStore({ pool, createTableIfMissing: true }) : undefined,
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax', secure: env.COOKIE_SECURE, maxAge: SESSION_MAX_AGE_MS },
});

export const requireAuth: RequestHandler = (req, _res, next) => {
  next(req.session.userId ? undefined : new HttpError(401, 'Sign in first'));
};

export const isAdmin = (userId: number | undefined) => userId === ADMIN_USER_ID;

/** Current user id; only call after requireAuth. */
export const currentUserId = (req: Parameters<RequestHandler>[0]) => req.session.userId as number;

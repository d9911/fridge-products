import bcrypt from 'bcryptjs';
import { Router } from 'express';
import { z } from 'zod';

import { env } from '../../config.js';
import { db } from '../../db/pool.js';
import { HttpError } from '../../lib/errors.js';
import { sendWelcome } from '../../lib/mailer.js';
import { isAdmin, requireAuth } from '../../lib/session.js';

import type { Request } from 'express';

const Email = z.string().trim().toLowerCase().email().max(120);
const Login = z.object({ email: Email, password: z.string().min(1).max(200) });
const Register = z.object({ email: Email, name: z.string().trim().min(1).max(60), password: z.string().min(4).max(200) });

type UserRow = { id: number; name: string; email: string };

const toUser = (u: UserRow) => ({ id: u.id, name: u.name, email: u.email, isAdmin: isAdmin(u.id) });

/** New session id on sign-in, so an old cookie cannot be fixed onto the account. */
function signIn(req: Request, user: UserRow) {
  return new Promise<void>((resolve, reject) => {
    req.session.regenerate((err) => {
      if (err) return reject(err);
      req.session.userId = user.id;
      req.session.name = user.name;
      resolve();
    });
  });
}

export const authRouter = Router()
  .get('/me', requireAuth, async (req, res) => {
    const { rows } = await db().query<UserRow>('SELECT id, name, email FROM "Users" WHERE id = $1', [req.session.userId]);
    if (!rows[0]) throw new HttpError(401, 'Sign in first');
    res.json(toUser(rows[0]));
  })
  .post('/register', async (req, res) => {
    const { email, name, password } = Register.parse(req.body);
    const taken = await db().query('SELECT 1 FROM "Users" WHERE lower(email) = $1', [email]);
    if (taken.rowCount) throw new HttpError(409, 'This email is already registered');
    const hash = await bcrypt.hash(password, env.SALT_ROUNDS);
    const { rows } = await db().query<UserRow>(
      'INSERT INTO "Users" (name, email, password, "createdAt", "updatedAt") VALUES ($1, $2, $3, now(), now()) RETURNING id, name, email',
      [name, email, hash],
    );
    const user = rows[0]!;
    await signIn(req, user);
    sendWelcome(email, name);
    res.status(201).json(toUser(user));
  })
  .post('/login', async (req, res) => {
    const { email, password } = Login.parse(req.body);
    const { rows } = await db().query<UserRow & { password: string }>('SELECT id, name, email, password FROM "Users" WHERE lower(email) = $1', [email]);
    const user = rows[0];
    // Same answer for an unknown email and a wrong password.
    if (!user || !(await bcrypt.compare(password, user.password))) throw new HttpError(401, 'Wrong email or password');
    await signIn(req, user);
    res.json(toUser(user));
  })
  .post('/logout', (req, res, next) => {
    req.session.destroy((err) => {
      if (err) return next(err);
      res.clearCookie('auth').sendStatus(204);
    });
  });

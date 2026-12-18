import cors from 'cors';
import express from 'express';
import helmet from 'helmet';

import { env, UPLOADS_URL } from './config.js';
import { errorHandler } from './lib/errors.js';
import { requestLog } from './lib/request-log.js';
import { sessionMiddleware } from './lib/session.js';
import { uploadDir } from './lib/upload.js';
import { authRouter } from './modules/auth/auth.router.js';
import { categoriesRouter } from './modules/categories/categories.router.js';
import { productsRouter } from './modules/products/products.router.js';

export const app = express()
  .disable('x-powered-by')
  .set('trust proxy', 1)
  .use(helmet())
  .use(cors({ origin: env.CORS_ORIGIN.split(','), credentials: true }))
  .use(express.json({ limit: '10kb' }))
  .use(requestLog)
  .get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  })
  .use(UPLOADS_URL, express.static(uploadDir, { maxAge: '7d' }))
  .use(sessionMiddleware)
  .use('/api/auth', authRouter)
  .use('/api/categories', categoriesRouter)
  .use('/api/products', productsRouter)
  .use('/api', (_req, res) => {
    res.status(404).json({ error: 'Not found' });
  })
  .use(errorHandler);

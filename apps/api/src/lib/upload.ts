import { randomUUID } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { unlink } from 'node:fs/promises';
import path from 'node:path';

import multer from 'multer';

import { env, MAX_IMAGE_BYTES, UPLOADS_URL } from '../config.js';

import { HttpError } from './errors.js';

/** Extensions kept for accepted image types. */
const IMAGE_TYPES = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp', 'image/gif': '.gif' } as const satisfies Record<string, string>;

export const uploadDir = path.resolve(env.UPLOAD_DIR);
mkdirSync(uploadDir, { recursive: true });

export const imageUpload = multer({
  storage: multer.diskStorage({
    destination: uploadDir,
    filename: (_req, file, cb) => cb(null, `${randomUUID()}${IMAGE_TYPES[file.mimetype as keyof typeof IMAGE_TYPES] ?? ''}`),
  }),
  limits: { fileSize: MAX_IMAGE_BYTES, files: 1 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype in IMAGE_TYPES) cb(null, true);
    else cb(new HttpError(400, 'Only JPEG, PNG, WebP or GIF images'));
  },
}).single('image');

export const imageUrl = (file: Express.Multer.File | undefined) => (file ? `${UPLOADS_URL}/${file.filename}` : undefined);

/** Removes a photo we stored. Foreign or legacy paths are left alone. */
export async function removeImage(url: string | null | undefined) {
  if (!url?.startsWith(`${UPLOADS_URL}/`)) return;
  await unlink(path.join(uploadDir, path.basename(url))).catch(() => undefined);
}

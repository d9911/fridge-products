const { randomUUID } = require('node:crypto');
const { mkdirSync } = require('node:fs');
const { unlink } = require('node:fs/promises');
const path = require('node:path');

const multer = require('multer');

const { env, MAX_IMAGE_BYTES, UPLOADS_URL } = require('../config');

/** Accepted image types and the extension kept for each. */
const IMAGE_TYPES = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp', 'image/gif': '.gif' };

const uploadDir = path.resolve(env.UPLOAD_DIR);
mkdirSync(uploadDir, { recursive: true });

const upload = multer({
  storage: multer.diskStorage({
    destination: uploadDir,
    filename: (_req, file, cb) => cb(null, `${randomUUID()}${IMAGE_TYPES[file.mimetype] || ''}`),
  }),
  limits: { fileSize: MAX_IMAGE_BYTES, files: 1 },
  fileFilter: (_req, file, cb) => cb(null, file.mimetype in IMAGE_TYPES),
});

const imageUrl = (file) => (file ? `${UPLOADS_URL}/${file.filename}` : null);

/** Deletes a photo we stored (the 2022 TODO "удаление через fs"). */
async function removeImage(url) {
  if (!url || !url.startsWith(`${UPLOADS_URL}/`)) return;
  await unlink(path.join(uploadDir, path.basename(url))).catch(() => undefined);
}

module.exports = { upload, uploadDir, imageUrl, removeImage };

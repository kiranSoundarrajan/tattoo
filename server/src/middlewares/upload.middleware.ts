import fs from 'fs';
import path from 'path';
import multer from 'multer';
import { Request } from 'express';

const UPLOAD_DIR = path.resolve(process.cwd(), 'uploads');
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const ALLOWED_EXT = new Set([
  '.jpeg',
  '.jpg',
  '.png',
  '.gif',
  '.webp',
  '.mp4',
  '.mov',
  '.avi',
  '.webm',
]);

const ALLOWED_MIME_PREFIXES = ['image/', 'video/'];

const storage = multer.diskStorage({
  destination: (_req: Request, _file, cb) => {
    cb(null, UPLOAD_DIR);
  },
  filename: (_req: Request, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
  },
});

const fileFilter = (
  _req: Request,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback
) => {
  const ext = path.extname(file.originalname).toLowerCase();
  const isValidExt = ALLOWED_EXT.has(ext);
  const isValidMime = ALLOWED_MIME_PREFIXES.some((prefix) =>
    file.mimetype.startsWith(prefix)
  );

  if (isValidExt && isValidMime) {
    return cb(null, true);
  }
  cb(new Error('Only images and videos are allowed'));
};

export const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 },
  fileFilter,
});

export const uploadSingle = (fieldName: string) => upload.single(fieldName);
export { UPLOAD_DIR };

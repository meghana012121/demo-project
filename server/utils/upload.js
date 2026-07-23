import multer from 'multer';
import path from 'path';
import fs from 'fs';
import sharp from 'sharp';
import { ApiError } from './apiError.js';

const UPLOAD_DIR = './uploads';
const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif', 'application/pdf'];
const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

// Ensure upload dir exists
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const subDir = file.mimetype.startsWith('image/') ? 'images' : 'files';
    const fullPath = path.join(UPLOAD_DIR, subDir);
    if (!fs.existsSync(fullPath)) fs.mkdirSync(fullPath, { recursive: true });
    cb(null, fullPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${uniqueSuffix}${ext}`);
  },
});

const fileFilter = (req, file, cb) => {
  if (ALLOWED_MIME_TYPES.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new ApiError(400, 'File type not allowed. Allowed: JPEG, PNG, WebP, GIF, PDF'), false);
  }
};

export const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: MAX_SIZE_BYTES },
});

/**
 * Optimize uploaded image using sharp: convert to webp, resize, strip metadata
 * @param {string} filePath - absolute path to original uploaded file
 * @param {Object} options - { maxWidth, quality }
 * @returns {Promise<Object>} metadata about optimized image
 */
export const optimizeImage = async (filePath, options = {}) => {
  const { maxWidth = 1200, quality = 80 } = options;

  if (!filePath) return null;
  const isImage = /\.(jpe?g|png|gif|webp)$/i.test(filePath);
  if (!isImage) return { url: `/uploads/files/${path.basename(filePath)}`, format: 'pdf' };

  const dir = path.dirname(filePath);
  const baseName = path.basename(filePath, path.extname(filePath));
  const outputPath = path.join(dir, `${baseName}.webp`);

  const meta = await sharp(filePath)
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality })
    .toFile(outputPath);

  // Remove original if it's a different file
  if (outputPath !== filePath && fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }

  const relativePath = outputPath.replace('./', '/').replace('\\', '/');
  const segments = relativePath.split('/');
  const urlPath = `/uploads/${segments[segments.length - 2]}/${segments[segments.length - 1]}`;

  return {
    url: urlPath,
    format: 'webp',
    width: meta.width,
    height: meta.height,
    sizeBytes: meta.size,
  };
};

/**
 * Delete a file from disk safely
 * @param {string} filePath
 */
export const deleteFile = (filePath) => {
  try {
    const diskPath = `.${filePath}`;
    if (fs.existsSync(diskPath)) {
      fs.unlinkSync(diskPath);
    }
  } catch {
    // silent
  }
};

import { Router } from 'express';
import { upload, uploadToCloudinary } from '../middleware/upload.js';
import { protect, authorize } from '../middleware/auth.js';
import asyncHandler from '../utils/asyncHandler.js';
import * as res from '../utils/responseFormatter.js';
import { AppError } from '../middleware/errorHandler.js';

const router = Router();

const validateFolder = (requestedFolder) => {
  const folder = String(requestedFolder || 'restaurant-platform/uploads').trim();
  if (
    folder.length > 80 ||
    folder.includes('..') ||
    !/^[a-zA-Z0-9_-]+(\/[a-zA-Z0-9_-]+)*$/.test(folder)
  ) {
    throw new AppError('Invalid upload folder path', 400);
  }
  return folder;
};

/**
 * POST /api/upload
 * Upload a single file via multipart/form-data.
 * Customers are restricted to validated <= 5MB images in avatars folder.
 */
router.post('/', protect, upload.single('image'), asyncHandler(async (req, response) => {
  if (!req.file) throw new AppError('No file uploaded', 400);

  const isPrivileged = ['merchant', 'admin'].includes(req.user?.role);
  if (!isPrivileged) {
    if (!req.file.mimetype?.startsWith('image/')) {
      throw new AppError('Only image uploads (JPEG, PNG, WebP, GIF) are allowed', 400);
    }
    if (req.file.size > 5 * 1024 * 1024) {
      throw new AppError('Image size cannot exceed 5 MB', 400);
    }
  }

  const folder = isPrivileged ? validateFolder(req.body.folder) : 'restaurant-platform/avatars';
  const resourceType = isPrivileged && req.file.mimetype === 'application/pdf' ? 'raw' : 'image';
  const result = await uploadToCloudinary(req.file.buffer, { folder, resourceType });

  res.success(response, {
    data: { url: result.url, publicId: result.publicId },
    message: 'File uploaded successfully'
  });
}));

/**
 * POST /api/upload/multiple
 * Upload multiple images (max 5). Merchant/Admin only.
 */
router.post('/multiple', protect, authorize('merchant', 'admin'), upload.array('images', 5), asyncHandler(async (req, response) => {
  if (!req.files?.length) throw new AppError('No files uploaded', 400);

  const folder = validateFolder(req.body.folder);
  const results = await Promise.all(
    req.files.map(file => {
      const resourceType = file.mimetype === 'application/pdf' ? 'raw' : 'image';
      return uploadToCloudinary(file.buffer, { folder, resourceType });
    })
  );

  res.success(response, {
    data: results.map(r => ({ url: r.url, publicId: r.publicId })),
    message: `${results.length} files uploaded`
  });
}));

export default router;

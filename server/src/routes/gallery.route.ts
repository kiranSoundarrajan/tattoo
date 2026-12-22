import { Router } from 'express';
import galleryController from '../controllers/galleryController';
import { authMiddleware, requirePermission } from '../middlewares/auth.middleware';
import { uploadSingle } from '../middlewares/upload.middleware';

const router = Router();

// Public routes
router.get('/', galleryController.getAllGalleryItems);
router.get('/category/:category', galleryController.getByCategory);
router.get('/:id', galleryController.getGalleryItemById);
router.patch('/:id/like', galleryController.likeGalleryItem);

// Permission-protected admin routes
router.post(
  '/',
  authMiddleware,
  requirePermission('gallery'),
  uploadSingle('image'),
  galleryController.createGalleryItem
);
router.put(
  '/:id',
  authMiddleware,
  requirePermission('gallery'),
  uploadSingle('image'),
  galleryController.updateGalleryItem
);
router.delete(
  '/:id',
  authMiddleware,
  requirePermission('gallery'),
  galleryController.deleteGalleryItem
);

export default router;

import { Router } from 'express';
import galleryController from '../controllers/galleryController';
import { uploadSingle } from '../middlewares/upload.middleware';
import { authMiddleware, adminMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// Public routes - everyone can view gallery
router.get('/', galleryController.getAllGalleryItems);

// Admin only routes
router.post('/', 
  authMiddleware, 
  adminMiddleware, 
  uploadSingle('image'),
  galleryController.createGalleryItem
);

router.delete('/:id', 
  authMiddleware, 
  adminMiddleware, 
  galleryController.deleteGalleryItem
);

export default router;
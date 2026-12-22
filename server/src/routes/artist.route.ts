import { Router } from 'express';
import artistController from '../controllers/artistController';
import { authMiddleware, requirePermission } from '../middlewares/auth.middleware';
import { uploadSingle } from '../middlewares/upload.middleware';

const router = Router();

// Public routes
router.get('/', artistController.getAllArtists);
router.get('/featured', artistController.getFeaturedArtists);
router.get('/:id', artistController.getArtistById);

// Permission-protected admin routes
router.post(
  '/',
  authMiddleware,
  requirePermission('artists'),
  uploadSingle('image'),
  artistController.createArtist
);
router.put(
  '/:id',
  authMiddleware,
  requirePermission('artists'),
  uploadSingle('image'),
  artistController.updateArtist
);
router.delete(
  '/:id',
  authMiddleware,
  requirePermission('artists'),
  artistController.deleteArtist
);

export default router;

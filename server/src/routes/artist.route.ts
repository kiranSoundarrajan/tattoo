import { Router } from 'express';
import artistController from '../controllers/artistController';
import { uploadSingle } from '../middlewares/upload.middleware';
import { authMiddleware, adminMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// Public routes - everyone can view artists
router.get('/', artistController.getAllArtists);

// Admin only routes
router.post('/',
  authMiddleware,
  adminMiddleware,
  uploadSingle('photo'),
  artistController.createArtist
);

router.delete('/:id',
  authMiddleware,
  adminMiddleware,
  artistController.deleteArtist
);

export default router;
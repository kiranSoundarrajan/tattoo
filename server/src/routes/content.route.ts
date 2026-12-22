import { Router } from 'express';
import contentController from '../controllers/contentController';
import { authMiddleware, requireAdminPanel } from '../middlewares/auth.middleware';

const router = Router();

// Public page content reads (Home, About, Services meta, Studio settings)
router.get('/', contentController.getAll);
router.get('/:key', contentController.getByKey);

// Admin panel update (controller verifies page-specific permission or super_admin)
router.put('/:key', authMiddleware, requireAdminPanel, contentController.upsertByKey);

export default router;

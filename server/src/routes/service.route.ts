import { Router } from 'express';
import serviceController from '../controllers/serviceController';
import { authMiddleware, requirePermission } from '../middlewares/auth.middleware';

const router = Router();

// Public routes
router.get('/', serviceController.getServices);

// Permission-protected admin routes
router.post(
  '/',
  authMiddleware,
  requirePermission('services'),
  serviceController.createService
);
router.put(
  '/:id',
  authMiddleware,
  requirePermission('services'),
  serviceController.updateService
);
router.delete(
  '/:id',
  authMiddleware,
  requirePermission('services'),
  serviceController.deleteService
);

export default router;

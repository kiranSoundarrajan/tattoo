import { Router } from 'express';
import dashboardController from '../controllers/dashboardController';
import { authMiddleware, requireAdminPanel } from '../middlewares/auth.middleware';

const router = Router();

router.get('/stats', authMiddleware, requireAdminPanel, dashboardController.getStats);

export default router;

import { Router } from 'express';
import superAdminController from '../controllers/superAdminController';
import { authMiddleware, requireSuperAdmin } from '../middlewares/auth.middleware';

const router = Router();

router.use(authMiddleware, requireSuperAdmin);

router.get('/permissions', superAdminController.getPermissionCatalog);
router.get('/admins', superAdminController.listAdmins);
router.post('/admins', superAdminController.createAdmin);
router.put('/admins/:id', superAdminController.updateAdmin);
router.patch('/admins/:id/status', superAdminController.toggleStatus);
router.delete('/admins/:id', superAdminController.deleteAdmin);

export default router;

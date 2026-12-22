import { Router } from 'express';
import contactController from '../controllers/contactController';
import { authMiddleware, requirePermission } from '../middlewares/auth.middleware';

const router = Router();

// Public contact submission
router.post('/', contactController.createContact);

// Permission-protected admin routes
router.get(
  '/',
  authMiddleware,
  requirePermission('contacts'),
  contactController.getContacts
);
router.patch(
  '/:id/read',
  authMiddleware,
  requirePermission('contacts'),
  contactController.setReadStatus
);
router.delete(
  '/:id',
  authMiddleware,
  requirePermission('contacts'),
  contactController.deleteContact
);

export default router;

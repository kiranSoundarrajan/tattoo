import { Router } from 'express';
import contactController from '../controllers/contactController';
import { authMiddleware, adminMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// Public route - anyone can submit contact form
router.post('/', contactController.createContact);

// Admin only routes
router.get('/', authMiddleware, adminMiddleware, contactController.getContacts);
router.delete('/:id', authMiddleware, adminMiddleware, contactController.deleteContact);

export default router;
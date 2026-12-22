import { Router } from 'express';
import appointmentController from '../controllers/appointmentController';
import { authMiddleware, requirePermission } from '../middlewares/auth.middleware';

const router = Router();

// Public booking submission
router.post('/', appointmentController.createAppointment);

// Permission-protected admin routes
router.get(
  '/',
  authMiddleware,
  requirePermission('bookings'),
  appointmentController.getAppointments
);
router.patch(
  '/:id/status',
  authMiddleware,
  requirePermission('bookings'),
  appointmentController.updateStatus
);
router.delete(
  '/:id',
  authMiddleware,
  requirePermission('bookings'),
  appointmentController.deleteAppointment
);

export default router;

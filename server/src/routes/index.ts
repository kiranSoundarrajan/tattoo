import { Router } from 'express';
import authRoutes from './auth.route';
import superAdminRoutes from './superAdmin.route';
import artistRoutes from './artist.route';
import galleryRoutes from './gallery.route';
import serviceRoutes from './service.route';
import appointmentRoutes from './appointment.route';
import contactRoutes from './contact.route';
import contentRoutes from './content.route';
import dashboardRoutes from './dashboard.route';

const router = Router();

router.use('/auth', authRoutes);
router.use('/super-admin', superAdminRoutes);
router.use('/artists', artistRoutes);
router.use('/gallery', galleryRoutes);
router.use('/services', serviceRoutes);
router.use('/appointments', appointmentRoutes);
router.use('/contact', contactRoutes);
router.use('/content', contentRoutes);
router.use('/dashboard', dashboardRoutes);

export default router;

import { Router } from 'express';
import authController from '../controllers/authController';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// Normal User portal
router.post('/register', authController.userRegister);
router.post('/login', authController.userLogin);

// Normal Admin portal
router.post('/admin/register', authController.adminRegister);
router.post('/admin/login', authController.adminLogin);

// Super Admin portal
router.post('/super-admin/login', authController.superAdminLogin);

// Email OTP verification & password reset (shared securely)
router.post('/verify-email', authController.verifyEmail);
router.post('/verify-otp', authController.verifyEmail);
router.post('/resend-verification', authController.resendVerification);
router.post('/forgot-password', authController.forgotPassword);
router.post('/reset-password', authController.resetPassword);

router.post('/logout', authController.logout);

// Authenticated account management
router.get('/me', authMiddleware, authController.getMe);
router.put('/profile', authMiddleware, authController.updateProfile);
router.put('/change-password', authMiddleware, authController.changePassword);

export default router;

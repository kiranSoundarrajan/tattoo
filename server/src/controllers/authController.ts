import { Request, Response, NextFunction } from 'express';
import authService from '../services/authService';
import authRecoveryService from '../services/authRecoveryService';
import { AuthRequest } from '../middlewares/auth.middleware';
import { sendSuccess } from '../utils/apiResponse';

class AuthController {
  // Normal User Portal
  async userRegister(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await authService.registerUser(req.body);
      return sendSuccess(
        res,
        result,
        201,
        'Account created! Please check your email to verify your account before signing in.'
      );
    } catch (error) {
      next(error);
    }
  }

  async userLogin(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await authService.loginByPortal(req.body, 'user');
      return sendSuccess(res, result, 200, 'Signed in successfully');
    } catch (error) {
      next(error);
    }
  }

  // Normal Admin Portal
  async adminRegister(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await authService.registerNormalAdmin(req.body);
      return sendSuccess(
        res,
        result,
        201,
        'Registration submitted. Please verify your email and wait for account approval.'
      );
    } catch (error) {
      next(error);
    }
  }

  async adminLogin(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await authService.loginByPortal(req.body, 'admin');
      return sendSuccess(res, result, 200, 'Signed in successfully');
    } catch (error) {
      next(error);
    }
  }

  // Super Admin Portal
  async superAdminLogin(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await authService.loginByPortal(req.body, 'super_admin');
      return sendSuccess(res, result, 200, 'Signed in successfully');
    } catch (error) {
      next(error);
    }
  }

  // Email OTP Verification & Password Reset
  async verifyEmail(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await authRecoveryService.verifyEmailOtp(
        req.body?.email,
        req.body?.otp
      );
      return sendSuccess(res, result, 200, 'Email verified successfully');
    } catch (error) {
      next(error);
    }
  }

  async resendVerification(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await authRecoveryService.resendVerification(req.body?.email);
      return sendSuccess(
        res,
        result,
        200,
        'If an unverified account exists for that email, a new 6-digit OTP has been sent.'
      );
    } catch (error) {
      next(error);
    }
  }

  async forgotPassword(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await authRecoveryService.forgotPassword(
        req.body?.email,
        req.body?.portal
      );
      return sendSuccess(
        res,
        result,
        200,
        'If an account exists for that email, a password reset link has been sent.'
      );
    } catch (error) {
      next(error);
    }
  }

  async resetPassword(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await authRecoveryService.resetPassword(
        req.body?.token,
        req.body?.password
      );
      return sendSuccess(
        res,
        result,
        200,
        'Password reset successfully. You can now sign in with your new password.'
      );
    } catch (error) {
      next(error);
    }
  }

  async logout(_req: Request, res: Response) {
    return sendSuccess(res, null, 200, 'Signed out successfully');
  }

  async getMe(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const user = await authService.getCurrentUser(req.user!.id);
      return sendSuccess(res, user);
    } catch (error) {
      next(error);
    }
  }

  async updateProfile(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const user = await authService.updateProfile(req.user!.id, req.body.name);
      return sendSuccess(res, user, 200, 'Profile updated successfully');
    } catch (error) {
      next(error);
    }
  }

  async changePassword(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      await authService.changePassword(
        req.user!.id,
        req.body.currentPassword,
        req.body.newPassword
      );
      return sendSuccess(res, null, 200, 'Password changed successfully');
    } catch (error) {
      next(error);
    }
  }
}

export default new AuthController();

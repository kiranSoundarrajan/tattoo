import bcrypt from 'bcryptjs';
import { env } from '../config/env';
import User, { IUserDocument } from '../models/User';
import { AppError } from '../utils/apiResponse';
import { validateEmail } from '../utils/helpers';
import {
  createHashedOtp,
  createHashedToken,
  hashToken,
  safeHashEqual,
} from '../utils/tokens';
import emailService from './emailService';

const OTP_TTL_MS = 10 * 60 * 1000; // 10 minutes
const MAX_OTP_ATTEMPTS = 5;
const RESET_TTL_MS = 60 * 60 * 1000; // 1 hour
const OTP_RE = /^\d{6}$/;

class AuthRecoveryService {
  async issueVerificationOtp(user: IUserDocument) {
    const { otp, otpHash } = createHashedOtp();
    user.emailOtpHash = otpHash;
    user.emailOtpExpires = new Date(Date.now() + OTP_TTL_MS);
    user.emailOtpAttempts = 0;
    await user.save();

    return emailService.sendVerificationOtpEmail(user.email, user.name, otp);
  }

  async verifyEmailOtp(emailInput: string, otpInput: string) {
    const email = emailInput?.toLowerCase().trim();
    const otp = otpInput?.trim() || '';

    if (!email || !validateEmail(email)) {
      throw new AppError('Please provide a valid email address', 400);
    }
    if (!OTP_RE.test(otp)) {
      throw new AppError('Please enter a valid 6-digit OTP code', 400);
    }

    const user = await User.findOne({ email });
    if (!user) {
      throw new AppError('Invalid or expired OTP code', 400);
    }

    if (user.isEmailVerified) {
      return { email: user.email, role: user.role, isActive: user.isActive };
    }

    if (
      !user.emailOtpHash ||
      !user.emailOtpExpires ||
      user.emailOtpExpires.getTime() <= Date.now()
    ) {
      throw new AppError('OTP has expired. Please request a new OTP.', 400);
    }

    const attempts = user.emailOtpAttempts || 0;
    if (attempts >= MAX_OTP_ATTEMPTS) {
      user.emailOtpHash = null;
      user.emailOtpExpires = null;
      await user.save();
      throw new AppError(
        'Too many invalid OTP attempts. Please request a new OTP.',
        429
      );
    }

    const providedHash = hashToken(otp);
    if (!safeHashEqual(providedHash, user.emailOtpHash)) {
      user.emailOtpAttempts = attempts + 1;
      if (user.emailOtpAttempts >= MAX_OTP_ATTEMPTS) {
        user.emailOtpHash = null;
        user.emailOtpExpires = null;
      }
      await user.save();
      const remaining = Math.max(0, MAX_OTP_ATTEMPTS - user.emailOtpAttempts);
      throw new AppError(
        remaining > 0
          ? `Invalid OTP code. ${remaining} attempt(s) remaining.`
          : 'Too many invalid OTP attempts. Please request a new OTP.',
        remaining > 0 ? 400 : 429
      );
    }

    user.isEmailVerified = true;
    user.emailOtpHash = null;
    user.emailOtpExpires = null;
    user.emailOtpAttempts = 0;
    await user.save();

    return {
      email: user.email,
      role: user.role,
      isActive: user.isActive,
    };
  }

  async resendVerification(emailInput: string) {
    const email = emailInput?.toLowerCase().trim();
    if (!email || !validateEmail(email)) {
      throw new AppError('Please provide a valid email address', 400);
    }

    const user = await User.findOne({ email });
    if (!user || user.isEmailVerified) {
      return { sent: true, previewMode: false };
    }

    const result = await this.issueVerificationOtp(user);
    return { sent: true, previewMode: result.previewMode };
  }

  async forgotPassword(emailInput: string, portalInput?: string) {
    const email = emailInput?.toLowerCase().trim();
    if (!email || !validateEmail(email)) {
      throw new AppError('Please provide a valid email address', 400);
    }

    const user = await User.findOne({ email });
    if (!user) {
      return { sent: true, previewMode: false };
    }

    const { rawToken, tokenHash } = createHashedToken();
    user.passwordResetTokenHash = tokenHash;
    user.passwordResetExpires = new Date(Date.now() + RESET_TTL_MS);
    await user.save();

    const portal = portalInput === 'admin' || user.role === 'admin' ? 'admin' : 'user';
    const resetUrl = `${env.CLIENT_URL}/reset-password?token=${rawToken}&portal=${portal}`;
    const result = await emailService.sendPasswordResetEmail(
      user.email,
      user.name,
      resetUrl
    );
    return { sent: true, previewMode: result.previewMode };
  }

  async resetPassword(rawToken: string, newPassword: string) {
    if (!rawToken?.trim()) {
      throw new AppError('Reset token is required', 400);
    }
    if (!newPassword || newPassword.length < 8) {
      throw new AppError('New password must be at least 8 characters', 400);
    }

    const tokenHash = hashToken(rawToken);
    const user = await User.findOne({
      passwordResetTokenHash: tokenHash,
      passwordResetExpires: { $gt: new Date() },
    });

    if (!user) {
      throw new AppError('Password reset link is invalid or has expired', 400);
    }

    user.password = await bcrypt.hash(newPassword, 12);
    user.passwordResetTokenHash = null;
    user.passwordResetExpires = null;
    await user.save();

    return { email: user.email, role: user.role };
  }
}

export default new AuthRecoveryService();

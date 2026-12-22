import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { env } from '../config/env';
import { USER_ROLES } from '../constants/permissions';
import User, { IUserDocument } from '../models/User';
import { IAdminRegister, ILogin, IUserPublic, IUserRegister } from '../types';
import { AppError } from '../utils/apiResponse';
import { generateToken, validateEmail } from '../utils/helpers';
import authRecoveryService from './authRecoveryService';

const toPublicUser = (user: IUserDocument): IUserPublic => ({
  id: user._id.toString(),
  name: user.name,
  email: user.email,
  role: user.role,
  isActive: user.isActive,
  isEmailVerified: Boolean(user.isEmailVerified),
  permissions: user.permissions || [],
  lastLoginAt: user.lastLoginAt || null,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});

const isValidSecretKey = (provided: string, expected: string): boolean => {
  const a = Buffer.from(provided, 'utf8');
  const b = Buffer.from(expected, 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
};

class AuthService {
  async registerUser(input: IUserRegister) {
    const name = input.name?.trim();
    const email = input.email?.toLowerCase().trim();
    const password = input.password || '';

    if (!name || name.length < 2) {
      throw new AppError('Name must be at least 2 characters', 400);
    }
    if (!email || !validateEmail(email)) {
      throw new AppError('Please provide a valid email address', 400);
    }
    if (password.length < 8) {
      throw new AppError('Password must be at least 8 characters', 400);
    }

    const existing = await User.findOne({ email });
    if (existing) {
      if (!existing.isEmailVerified && existing.role === USER_ROLES.USER) {
        existing.name = name;
        existing.password = await bcrypt.hash(password, 12);
        const emailResult = await authRecoveryService.issueVerificationOtp(existing);
        return {
          user: toPublicUser(existing),
          requiresVerification: true,
          emailPreviewMode: emailResult.previewMode,
        };
      }
      throw new AppError('An account with this email already exists', 409);
    }

    const user = await User.create({
      name,
      email,
      password: await bcrypt.hash(password, 12),
      role: USER_ROLES.USER,
      isActive: true,
      isEmailVerified: false,
      permissions: [],
    });

    const emailResult = await authRecoveryService.issueVerificationOtp(user);
    return {
      user: toPublicUser(user),
      requiresVerification: true,
      emailPreviewMode: emailResult.previewMode,
    };
  }

  async registerNormalAdmin(input: IAdminRegister) {
    const name = input.name?.trim();
    const email = input.email?.toLowerCase().trim();
    const password = input.password || '';
    const secretKey = input.secretKey?.trim() || '';

    if (!env.ADMIN_REGISTER_SECRET) {
      throw new AppError('Admin registration is currently disabled', 503);
    }
    if (!secretKey || !isValidSecretKey(secretKey, env.ADMIN_REGISTER_SECRET)) {
      throw new AppError('Invalid admin registration secret key', 403);
    }
    if (!name || name.length < 2) {
      throw new AppError('Name must be at least 2 characters', 400);
    }
    if (!email || !validateEmail(email)) {
      throw new AppError('Please provide a valid email address', 400);
    }
    if (password.length < 8) {
      throw new AppError('Password must be at least 8 characters', 400);
    }

    const existing = await User.findOne({ email });
    if (existing) {
      if (!existing.isEmailVerified && existing.role === USER_ROLES.ADMIN) {
        existing.name = name;
        existing.password = await bcrypt.hash(password, 12);
        existing.isActive = false;
        existing.permissions = [];
        const emailResult = await authRecoveryService.issueVerificationOtp(existing);
        return {
          user: toPublicUser(existing),
          pendingApproval: true,
          requiresVerification: true,
          emailPreviewMode: emailResult.previewMode,
        };
      }
      throw new AppError('An account with this email already exists', 409);
    }

    const user = await User.create({
      name,
      email,
      password: await bcrypt.hash(password, 12),
      role: USER_ROLES.ADMIN,
      isActive: false,
      isEmailVerified: false,
      permissions: [],
    });

    const emailResult = await authRecoveryService.issueVerificationOtp(user);
    return {
      user: toPublicUser(user),
      pendingApproval: true,
      requiresVerification: true,
      emailPreviewMode: emailResult.previewMode,
    };
  }

  async loginByPortal(
    loginData: ILogin,
    requiredRole: 'user' | 'admin' | 'super_admin'
  ) {
    const email = loginData.email?.toLowerCase().trim();
    const password = loginData.password || '';

    if (!email || !password) {
      throw new AppError('Email and password are required', 400);
    }

    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new AppError('Invalid email or password', 401);
    }

    if (user.role !== requiredRole) {
      const portalLabel =
        requiredRole === USER_ROLES.SUPER_ADMIN
          ? 'Super Admin'
          : requiredRole === USER_ROLES.ADMIN
            ? 'Admin'
            : 'User';
      throw new AppError(
        `This account is not authorized for the ${portalLabel} portal`,
        403
      );
    }

    if (requiredRole !== USER_ROLES.SUPER_ADMIN && !user.isEmailVerified) {
      throw new AppError(
        'Please verify your email address before signing in. Check your inbox or resend the verification email.',
        403,
        { code: 'EMAIL_NOT_VERIFIED' }
      );
    }

    if (!user.isActive) {
      throw new AppError(
        'Your account is inactive or pending approval',
        403
      );
    }

    user.lastLoginAt = new Date();
    await user.save();

    const token = generateToken({
      userId: user._id.toString(),
      role: user.role,
    });

    return { user: toPublicUser(user), token };
  }

  async getCurrentUser(userId: string) {
    const user = await User.findById(userId).select('-password');
    if (!user) throw new AppError('User not found', 404);
    return toPublicUser(user);
  }

  async updateProfile(userId: string, name: string) {
    const trimmed = name?.trim();
    if (!trimmed || trimmed.length < 2) {
      throw new AppError('Name must be at least 2 characters', 400);
    }
    const user = await User.findByIdAndUpdate(
      userId,
      { name: trimmed },
      { returnDocument: 'after', runValidators: true }
    ).select('-password');
    if (!user) throw new AppError('User not found', 404);
    return toPublicUser(user);
  }

  async changePassword(userId: string, currentPassword: string, newPassword: string) {
    if (!currentPassword || !newPassword) {
      throw new AppError('Current and new passwords are required', 400);
    }
    if (newPassword.length < 8) {
      throw new AppError('New password must be at least 8 characters', 400);
    }
    const user = await User.findById(userId);
    if (!user) throw new AppError('User not found', 404);
    if (!(await bcrypt.compare(currentPassword, user.password))) {
      throw new AppError('Current password is incorrect', 400);
    }
    user.password = await bcrypt.hash(newPassword, 12);
    await user.save();
    return true;
  }
}

export default new AuthService();

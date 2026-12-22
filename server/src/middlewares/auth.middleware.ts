import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import { env } from '../config/env';
import { AdminPermission, USER_ROLES, UserRole } from '../constants/permissions';
import User from '../models/User';
import { IAuthenticatedUser, IJwtPayload } from '../types';
import { sendError } from '../utils/apiResponse';

export interface AuthRequest extends Request {
  user?: IAuthenticatedUser;
}

const ADMIN_PANEL_ROLE_SET: ReadonlySet<string> = new Set([
  USER_ROLES.SUPER_ADMIN,
  USER_ROLES.ADMIN,
]);

/**
 * Verifies JWT and loads live user state from MongoDB so deactivated accounts
 * or revoked permissions are blocked immediately.
 */
export const authMiddleware = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.header('Authorization');
    const token = authHeader?.startsWith('Bearer ')
      ? authHeader.slice(7).trim()
      : '';

    if (!token) {
      return sendError(res, 'No token, authorization denied', 401);
    }

    const decoded = jwt.verify(token, env.JWT_SECRET) as IJwtPayload;
    if (!decoded.userId || !mongoose.isValidObjectId(decoded.userId)) {
      return sendError(res, 'Token is not valid', 401);
    }

    const user = await User.findById(decoded.userId)
      .select('name email role isActive permissions')
      .lean();

    if (!user) {
      return sendError(res, 'User account no longer exists', 401);
    }

    if (!user.isActive) {
      return sendError(
        res,
        'Your account is inactive or pending Super Admin approval',
        403
      );
    }

    req.user = {
      id: String(user._id),
      name: user.name,
      email: user.email,
      role: user.role as UserRole,
      isActive: user.isActive,
      permissions: (user.permissions || []) as AdminPermission[],
      permissionSet: new Set(user.permissions || []),
    };

    next();
  } catch {
    return sendError(res, 'Token is not valid', 401);
  }
};

export const requireSuperAdmin = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  if (!req.user || req.user.role !== USER_ROLES.SUPER_ADMIN) {
    return sendError(res, 'Access denied. Super Admin only.', 403);
  }
  next();
};

export const requireAdminPanel = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  if (!req.user || !ADMIN_PANEL_ROLE_SET.has(req.user.role)) {
    return sendError(res, 'Access denied. Admin privileges required.', 403);
  }
  next();
};

/**
 * Checks permission in O(1) using the precomputed permissionSet.
 * Super admins bypass individual page permission checks.
 */
export const requirePermission = (permission: AdminPermission) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return sendError(res, 'Authorization required', 401);
    }

    if (req.user.role === USER_ROLES.SUPER_ADMIN) {
      return next();
    }

    if (
      req.user.role !== USER_ROLES.ADMIN ||
      !req.user.permissionSet.has(permission)
    ) {
      return sendError(
        res,
        `Access denied. Missing "${permission}" permission.`,
        403
      );
    }

    next();
  };
};

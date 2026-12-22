import { AdminPermission, UserRole } from '../constants/permissions';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  isEmailVerified?: boolean;
  permissions: AdminPermission[];
  lastLoginAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface UserRegisterData {
  name: string;
  email: string;
  password: string;
}

export interface AdminRegisterData {
  name: string;
  email: string;
  password: string;
  secretKey: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface RegisterResponse {
  user: User;
  pendingApproval?: boolean;
  requiresVerification?: boolean;
  emailPreviewMode?: boolean;
}

export interface AdminUserPayload {
  name: string;
  email: string;
  password?: string;
  permissions: AdminPermission[];
  isActive: boolean;
}

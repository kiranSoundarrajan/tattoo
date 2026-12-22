import api, { ApiEnvelope, unwrapData } from './axiosConfig';
import {
  AdminRegisterData,
  AuthResponse,
  LoginCredentials,
  RegisterResponse,
  User,
  UserRegisterData,
} from '../types';

export const authApi = {
  // Normal User
  userLogin: (credentials: LoginCredentials) =>
    unwrapData<AuthResponse>(api.post('/auth/login', credentials)),
  userRegister: (data: UserRegisterData) =>
    api.post('/auth/register', data) as unknown as Promise<
      ApiEnvelope<RegisterResponse>
    >,

  // Normal Admin
  adminLogin: (credentials: LoginCredentials) =>
    unwrapData<AuthResponse>(api.post('/auth/admin/login', credentials)),
  adminRegister: (data: AdminRegisterData) =>
    api.post('/auth/admin/register', data) as unknown as Promise<
      ApiEnvelope<RegisterResponse>
    >,

  // Super Admin
  superAdminLogin: (credentials: LoginCredentials) =>
    unwrapData<AuthResponse>(api.post('/auth/super-admin/login', credentials)),

  // Email OTP Verification & Password Recovery
  verifyEmailOtp: (email: string, otp: string) =>
    api.post('/auth/verify-otp', { email, otp }) as unknown as Promise<
      ApiEnvelope<{ email: string; role: string; isActive: boolean }>
    >,
  resendVerification: (email: string) =>
    api.post('/auth/resend-verification', { email }) as unknown as Promise<
      ApiEnvelope<{ sent: boolean; previewMode: boolean }>
    >,
  forgotPassword: (email: string, portal: 'user' | 'admin' = 'user') =>
    api.post('/auth/forgot-password', { email, portal }) as unknown as Promise<
      ApiEnvelope<{ sent: boolean; previewMode: boolean }>
    >,
  resetPassword: (token: string, password: string) =>
    api.post('/auth/reset-password', { token, password }) as unknown as Promise<
      ApiEnvelope<{ email: string; role: string }>
    >,

  // Account
  logout: () => api.post('/auth/logout') as unknown as Promise<ApiEnvelope<null>>,
  getMe: () => unwrapData<User>(api.get('/auth/me')),
  updateProfile: (name: string) =>
    unwrapData<User>(api.put('/auth/profile', { name })),
  changePassword: (currentPassword: string, newPassword: string) =>
    api.put('/auth/change-password', {
      currentPassword,
      newPassword,
    }) as unknown as Promise<ApiEnvelope<null>>,
};

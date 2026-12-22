import { AdminPermission, AppointmentStatus, UserRole } from '../constants/permissions';

export interface IContact {
  id?: string;
  name: string;
  phone: string;
  email: string;
  subject?: string;
  message?: string;
  isRead?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ILogin {
  email: string;
  password: string;
}

export interface IUserRegister {
  name: string;
  email: string;
  password: string;
}

export interface IAdminRegister {
  name: string;
  email: string;
  password: string;
  secretKey: string;
}

export interface IUserPublic {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  isEmailVerified: boolean;
  permissions: AdminPermission[];
  lastLoginAt?: Date | null;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IJwtPayload {
  userId: string;
  role: UserRole;
}

export interface IAuthenticatedUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  permissions: AdminPermission[];
  /** Precomputed O(1) lookup set attached by authMiddleware. */
  permissionSet: ReadonlySet<string>;
}

export interface IArtistInput {
  name: string;
  slug?: string;
  title?: string;
  bio: string;
  imageUrl: string;
  specialization: string[];
  experience: number;
  hourlyRate?: number;
  rating?: number;
  instagram?: string;
  facebook?: string;
  twitter?: string;
  isFeatured?: boolean;
  isActive?: boolean;
}

export interface IGalleryInput {
  title: string;
  description?: string;
  imageUrl: string;
  type: 'image' | 'video';
  category: string;
  artistId?: string | null;
  tags?: string[];
  isFeatured?: boolean;
}

export interface IServiceInput {
  title: string;
  slug?: string;
  description: string;
  priceLabel: string;
  basePrice: number;
  duration: string;
  features: string[];
  popular?: boolean;
  isActive?: boolean;
  order?: number;
  icon?: string;
}

export interface IAppointmentInput {
  artistId: string;
  service: string;
  date: string;
  time: string;
  duration: number;
  location: string;
  description: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
}

export interface IAppointmentFilter {
  status?: AppointmentStatus;
  artistId?: string;
  search?: string;
}

export interface ICreateAdminBySuperInput {
  name: string;
  email: string;
  password: string;
  permissions: AdminPermission[];
  isActive?: boolean;
}

export interface IUpdateAdminBySuperInput {
  name?: string;
  email?: string;
  password?: string;
  permissions?: AdminPermission[];
  isActive?: boolean;
}

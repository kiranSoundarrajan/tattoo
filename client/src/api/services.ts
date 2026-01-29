// src/api/services.ts
import api from './axiosConfig';

// Types
export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  artistId?: string;
  artistName?: string;
  tags: string[];
  createdAt: string;
  updatedAt: string; // Add this line
  views?: number;
  likes?: number;
}

export interface Artist {
  id: string;
  name: string;
  title: string;
  bio: string;
  specialization: string[];
  experience: number;
  imageUrl: string;
  instagram?: string;
  isFeatured: boolean;
  portfolio?: string[];
  rating?: number;
  hourlyRate?: number; // Add this line
  createdAt?: string; // Optional
  updatedAt?: string; // Optional
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface AppointmentData {
  artistId: string;
  date: string;
  time: string;
  duration: number;
  service: string;
  description?: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

// Response interfaces for API
interface ApiResponse<T> {
  data: T;
  message?: string;
  status: number;
}

// Gallery API
export const galleryApi = {
  getAll: () => api.get<ApiResponse<GalleryItem[]>>('/gallery').then(res => res.data.data),
  getById: (id: string) => api.get<ApiResponse<GalleryItem>>(`/gallery/${id}`).then(res => res.data.data),
  getByCategory: (category: string) => 
    api.get<ApiResponse<GalleryItem[]>>(`/gallery/category/${category}`).then(res => res.data.data),
  create: (data: FormData) => api.post<ApiResponse<GalleryItem>>('/gallery', data).then(res => res.data.data),
  update: (id: string, data: FormData) => api.put<ApiResponse<GalleryItem>>(`/gallery/${id}`, data).then(res => res.data.data),
  delete: (id: string) => api.delete(`/gallery/${id}`),
};

// Artists API
export const artistsApi = {
  getAll: () => api.get<ApiResponse<Artist[]>>('/artists').then(res => res.data.data),
  getFeatured: () => api.get<ApiResponse<Artist[]>>('/artists/featured').then(res => res.data.data),
  getById: (id: string) => api.get<ApiResponse<Artist>>(`/artists/${id}`).then(res => res.data.data),
  create: (data: FormData) => api.post<ApiResponse<Artist>>('/artists', data).then(res => res.data.data),
  update: (id: string, data: FormData) => api.put<ApiResponse<Artist>>(`/artists/${id}`, data).then(res => res.data.data),
};

// Appointment API
export const appointmentApi = {
  create: (data: AppointmentData) => api.post<ApiResponse<any>>('/appointments', data).then(res => res.data),
  getAll: (params?: any) => api.get<ApiResponse<any>>('/appointments', { params }).then(res => res.data),
  updateStatus: (id: string, status: string) => 
    api.patch<ApiResponse<any>>(`/appointments/${id}/status`, { status }).then(res => res.data),
};

// Contact API
export const contactApi = {
  sendMessage: (data: ContactFormData) => api.post<ApiResponse<any>>('/contact', data).then(res => res.data),
  getAllMessages: () => api.get<ApiResponse<any>>('/admin/contact').then(res => res.data),
  markAsRead: (id: string) => api.patch<ApiResponse<any>>(`/admin/contact/${id}/read`).then(res => res.data),
};

// Auth API
export const authApi = {
  login: (credentials: LoginCredentials) => 
    api.post<ApiResponse<AuthResponse>>('/auth/login', credentials).then(res => res.data.data),
  register: (data: RegisterData) => 
    api.post<ApiResponse<AuthResponse>>('/auth/register', data).then(res => res.data.data),
  logout: () => api.post('/auth/logout') as Promise<void>,
  refreshToken: () => api.post<ApiResponse<{ token: string }>>('/auth/refresh').then(res => res.data.data),
  forgotPassword: (email: string) => 
    api.post<ApiResponse<any>>('/auth/forgot-password', { email }).then(res => res.data),
  resetPassword: (token: string, password: string) => 
    api.post<ApiResponse<any>>('/auth/reset-password', { token, password }).then(res => res.data),
  getProfile: () => api.get<ApiResponse<any>>('/auth/profile').then(res => res.data.data),
  updateProfile: (data: any) => api.put<ApiResponse<any>>('/auth/profile', data).then(res => res.data.data),
};

// Admin API
export const adminApi = {
  login: (credentials: LoginCredentials) =>
    api.post<ApiResponse<{ token: string; user: any }>>('/admin/login', credentials).then(res => res.data.data),
  getDashboardStats: () => api.get<ApiResponse<any>>('/admin/dashboard/stats').then(res => res.data.data),
  getRecentActivities: () => api.get<ApiResponse<any>>('/admin/dashboard/activities').then(res => res.data.data),
  getUsers: () => api.get<ApiResponse<any>>('/admin/users').then(res => res.data.data),
  updateUser: (id: string, data: any) => api.put<ApiResponse<any>>(`/admin/users/${id}`, data).then(res => res.data.data),
  deleteUser: (id: string) => api.delete(`/admin/users/${id}`) as Promise<void>,
};
import api, { ApiEnvelope, unwrapData } from './axiosConfig';
import {
  Appointment,
  AppointmentPayload,
  AppointmentStatus,
  Artist,
  ContactFormData,
  ContactMessage,
  DashboardStats,
  GalleryItem,
  PageContentKey,
  ServiceItem,
  SiteContentBundle,
} from '../types';

export const artistsApi = {
  getAll: (includeInactive = false) =>
    unwrapData<Artist[]>(
      api.get('/artists', { params: includeInactive ? { includeInactive: true } : {} })
    ),
  getFeatured: () => unwrapData<Artist[]>(api.get('/artists/featured')),
  getById: (id: string) => unwrapData<Artist>(api.get(`/artists/${id}`)),
  create: (data: FormData | Record<string, unknown>) =>
    unwrapData<Artist>(api.post('/artists', data)),
  update: (id: string, data: FormData | Record<string, unknown>) =>
    unwrapData<Artist>(api.put(`/artists/${id}`, data)),
  delete: (id: string) =>
    api.delete(`/artists/${id}`) as unknown as Promise<ApiEnvelope<null>>,
};

export const galleryApi = {
  getAll: (params?: { category?: string; search?: string; artistId?: string }) =>
    unwrapData<GalleryItem[]>(api.get('/gallery', { params })),
  getByCategory: (category: string) =>
    unwrapData<GalleryItem[]>(api.get(`/gallery/category/${category}`)),
  getById: (id: string) => unwrapData<GalleryItem>(api.get(`/gallery/${id}`)),
  toggleLike: (id: string, liked: boolean) =>
    unwrapData<{ id: string; likes: number }>(
      api.patch(`/gallery/${id}/like`, { liked })
    ),
  create: (data: FormData | Record<string, unknown>) =>
    unwrapData<GalleryItem>(api.post('/gallery', data)),
  update: (id: string, data: FormData | Record<string, unknown>) =>
    unwrapData<GalleryItem>(api.put(`/gallery/${id}`, data)),
  delete: (id: string) =>
    api.delete(`/gallery/${id}`) as unknown as Promise<ApiEnvelope<null>>,
};

export const servicesApi = {
  getAll: (includeInactive = false) =>
    unwrapData<ServiceItem[]>(
      api.get('/services', { params: includeInactive ? { includeInactive: true } : {} })
    ),
  create: (data: Record<string, unknown>) =>
    unwrapData<ServiceItem>(api.post('/services', data)),
  update: (id: string, data: Record<string, unknown>) =>
    unwrapData<ServiceItem>(api.put(`/services/${id}`, data)),
  delete: (id: string) =>
    api.delete(`/services/${id}`) as unknown as Promise<ApiEnvelope<null>>,
};

export const appointmentsApi = {
  create: (data: AppointmentPayload) =>
    unwrapData<Appointment>(api.post('/appointments', data)),
  getAll: (params?: { status?: string; search?: string; artistId?: string }) =>
    unwrapData<Appointment[]>(api.get('/appointments', { params })),
  updateStatus: (id: string, status: AppointmentStatus) =>
    unwrapData<Appointment>(api.patch(`/appointments/${id}/status`, { status })),
  delete: (id: string) =>
    api.delete(`/appointments/${id}`) as unknown as Promise<ApiEnvelope<null>>,
};

export const contactsApi = {
  sendMessage: (data: ContactFormData) =>
    unwrapData<ContactMessage>(api.post('/contact', data)),
  getAll: (unreadOnly = false) =>
    unwrapData<ContactMessage[]>(
      api.get('/contact', { params: unreadOnly ? { unreadOnly: true } : {} })
    ),
  setReadStatus: (id: string, isRead: boolean) =>
    unwrapData<ContactMessage>(api.patch(`/contact/${id}/read`, { isRead })),
  delete: (id: string) =>
    api.delete(`/contact/${id}`) as unknown as Promise<ApiEnvelope<null>>,
};

export const contentApi = {
  getAll: () => unwrapData<SiteContentBundle>(api.get('/content')),
  getByKey: <K extends PageContentKey>(key: K) =>
    unwrapData<{ pageKey: K; data: SiteContentBundle[K]; updatedAt: string | null }>(
      api.get(`/content/${key}`)
    ),
  update: <K extends PageContentKey>(key: K, data: SiteContentBundle[K]) =>
    unwrapData<{ pageKey: K; data: SiteContentBundle[K]; updatedAt: string }>(
      api.put(`/content/${key}`, { data })
    ),
};

export const dashboardApi = {
  getStats: () => unwrapData<DashboardStats>(api.get('/dashboard/stats')),
};

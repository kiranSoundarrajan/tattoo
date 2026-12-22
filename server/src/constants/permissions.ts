export const USER_ROLES = {
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  USER: 'user',
} as const;

export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES];

export const ADMIN_PERMISSIONS = [
  'home',
  'about',
  'services',
  'artists',
  'gallery',
  'bookings',
  'contacts',
  'settings',
] as const;

export type AdminPermission = (typeof ADMIN_PERMISSIONS)[number];

/** O(1) lookup set for validating incoming permission strings. */
export const PERMISSION_SET: ReadonlySet<string> = new Set(ADMIN_PERMISSIONS);

export const PERMISSION_LABELS: Readonly<Record<AdminPermission, string>> = {
  home: 'Home Page',
  about: 'About Page',
  services: 'Services Page',
  artists: 'Artists Management',
  gallery: 'Gallery Management',
  bookings: 'Bookings & Appointments',
  contacts: 'Contact Inquiries',
  settings: 'Studio Settings',
};

export const PAGE_CONTENT_KEYS = ['home', 'about', 'services_meta', 'settings'] as const;
export type PageContentKey = (typeof PAGE_CONTENT_KEYS)[number];

/** O(1) map from public content key to the admin permission required to edit it. */
export const CONTENT_KEY_PERMISSION_MAP: Readonly<Record<PageContentKey, AdminPermission>> = {
  home: 'home',
  about: 'about',
  services_meta: 'services',
  settings: 'settings',
};

export const APPOINTMENT_STATUSES = [
  'pending',
  'confirmed',
  'completed',
  'cancelled',
] as const;
export type AppointmentStatus = (typeof APPOINTMENT_STATUSES)[number];
export const APPOINTMENT_STATUS_SET: ReadonlySet<string> = new Set(APPOINTMENT_STATUSES);

export const sanitizePermissions = (input: unknown): AdminPermission[] => {
  if (!Array.isArray(input)) return [];
  const unique = new Set<AdminPermission>();
  for (const item of input) {
    if (typeof item === 'string' && PERMISSION_SET.has(item)) {
      unique.add(item as AdminPermission);
    }
  }
  return Array.from(unique);
};

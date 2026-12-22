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

export const PERMISSION_META: Readonly<
  Record<AdminPermission, { label: string; description: string; path: string }>
> = {
  home: {
    label: 'Home Page',
    description: 'Hero banner, stats, testimonials & CTA',
    path: '/admin/home',
  },
  about: {
    label: 'About Page',
    description: 'Studio story, core values, stats & team copy',
    path: '/admin/about',
  },
  services: {
    label: 'Services Page',
    description: 'Services catalog, pricing, process & safety',
    path: '/admin/services',
  },
  artists: {
    label: 'Artists',
    description: 'Create, edit, feature & remove artists',
    path: '/admin/artists',
  },
  gallery: {
    label: 'Gallery',
    description: 'Upload, edit, categorize & delete gallery items',
    path: '/admin/gallery',
  },
  bookings: {
    label: 'Bookings',
    description: 'Review & update client appointment statuses',
    path: '/admin/bookings',
  },
  contacts: {
    label: 'Contacts',
    description: 'Read, manage & delete client inquiries',
    path: '/admin/contacts',
  },
  settings: {
    label: 'Studio Settings',
    description: 'Address, phone, email, hours & social links',
    path: '/admin/settings',
  },
};

export const buildPermissionSet = (
  permissions?: readonly string[] | null
): ReadonlySet<string> => new Set(permissions || []);

export const canAccessPermission = (
  role: UserRole | undefined,
  permissionSet: ReadonlySet<string>,
  permission: AdminPermission
): boolean => {
  if (role === USER_ROLES.SUPER_ADMIN) return true;
  if (role !== USER_ROLES.ADMIN) return false;
  return permissionSet.has(permission);
};

import { env } from '../config/env';

const API_ORIGIN = env.VITE_API_URL.replace(/\/api\/?$/, '');

/**
 * Resolves relative backend upload paths (e.g. "/uploads/file.jpg") to full URLs
 * while leaving absolute http(s) URLs and local public assets untouched.
 */
export const resolveMediaUrl = (url?: string | null): string => {
  if (!url) return '';
  if (url.startsWith('/uploads/')) {
    return `${API_ORIGIN}${url}`;
  }
  return url;
};

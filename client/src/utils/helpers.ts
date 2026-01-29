// src/utils/helpers.ts
import { GalleryCategory } from '../types';

// Format date
export const formatDate = (date: string | Date): string => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

// Format time
export const formatTime = (time: string): string => {
  return new Date(`2000-01-01T${time}`).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
};

// Slugify string
export const slugify = (text: string): string => {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

// Generate unique ID
export const generateId = (): string => {
  return Math.random().toString(36).substr(2, 9);
};

// Debounce function
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void => {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

// Format price
export const formatPrice = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(amount);
};

// Get category color
export const getCategoryColor = (category: GalleryCategory): string => {
  const colors: Record<GalleryCategory, string> = {
    traditional: 'bg-red-500',
    realism: 'bg-blue-500',
    tribal: 'bg-ink-dark-900',
    watercolor: 'bg-purple-500',
    geometric: 'bg-yellow-500',
    lettering: 'bg-green-500',
    japanese: 'bg-ink-primary-600',
    blackwork: 'bg-black',
    color: 'bg-pink-500',
    mini: 'bg-indigo-500',
  };
  return colors[category] || 'bg-gray-500';
};
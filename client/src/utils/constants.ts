// utils/constants.ts
// App constants
export const APP_NAME = 'Ink Masters Tattoo Studio';
export const APP_DESCRIPTION = 'Premium tattoo studio with award-winning artists';
export const APP_VERSION = '1.0.0';

// API endpoints
export const API_ENDPOINTS = {
  GALLERY: '/gallery',
  ARTISTS: '/artists',
  APPOINTMENTS: '/appointments',
  CONTACT: '/contact',
  AUTH: '/auth',
  ADMIN: '/admin',
};

// Gallery categories
export const GALLERY_CATEGORIES = [
  { value: 'all', label: 'All Categories' },
  { value: 'traditional', label: 'Traditional' },
  { value: 'realism', label: 'Realism' },
  { value: 'tribal', label: 'Tribal' },
  { value: 'watercolor', label: 'Watercolor' },
  { value: 'geometric', label: 'Geometric' },
  { value: 'lettering', label: 'Lettering' },
  { value: 'japanese', label: 'Japanese' },
  { value: 'blackwork', label: 'Blackwork' },
  { value: 'color', label: 'Color' },
  { value: 'mini', label: 'Mini' },
];

// Tattoo styles/specializations
export const TATTOO_STYLES = [
  'Traditional',
  'Realism',
  'Tribal',
  'Watercolor',
  'Geometric',
  'Lettering',
  'Japanese',
  'Blackwork',
  'Neo-traditional',
  'New School',
  'Dotwork',
  'Script',
  'Portrait',
  'Cover-up',
];

// Services
export const SERVICES = [
  { name: 'Custom Tattoo', price: 150, duration: '2-6 hours' },
  { name: 'Flash Tattoo', price: 100, duration: '1-3 hours' },
  { name: 'Cover-up', price: 200, duration: '3-8 hours' },
  { name: 'Touch-up', price: 50, duration: '30-60 mins' },
  { name: 'Consultation', price: 0, duration: '30 mins' },
];

// Social links
export const SOCIAL_LINKS = {
  INSTAGRAM: 'https://instagram.com',
  FACEBOOK: 'https://facebook.com',
  TWITTER: 'https://twitter.com',
  TIKTOK: 'https://tiktok.com',
};

// Contact info
export const CONTACT_INFO = {
  ADDRESS: '123 Ink Street, Art City, AC 12345',
  PHONE: '(123) 456-7890',
  EMAIL: 'info@inkmasters.com',
  HOURS: 'Mon-Sat: 10AM-8PM, Sun: 12PM-6PM',
};

// Default images
export const DEFAULT_IMAGES = {
  ARTIST: '/images/default-artist.jpg',
  GALLERY: '/images/default-gallery.jpg',
  LOGO: '/images/logo.png',
  HERO: '/images/hero-bg.jpg',
};

// Helper functions

// Get category color based on category
export const getCategoryColor = (category: string): string => {
  const colors: Record<string, string> = {
    traditional: 'bg-red-100 text-red-800',
    realism: 'bg-blue-100 text-blue-800',
    tribal: 'bg-yellow-100 text-yellow-800',
    watercolor: 'bg-purple-100 text-purple-800',
    geometric: 'bg-green-100 text-green-800',
    lettering: 'bg-indigo-100 text-indigo-800',
    japanese: 'bg-pink-100 text-pink-800',
    blackwork: 'bg-gray-800 text-white',
    color: 'bg-gradient-to-r from-pink-200 to-orange-200 text-gray-800',
    mini: 'bg-teal-100 text-teal-800',
    'neo-traditional': 'bg-orange-100 text-orange-800',
    'new-school': 'bg-cyan-100 text-cyan-800',
    dotwork: 'bg-violet-100 text-violet-800',
    script: 'bg-amber-100 text-amber-800',
    portrait: 'bg-slate-100 text-slate-800',
    'cover-up': 'bg-rose-100 text-rose-800',
  };
  
  return colors[category] || 'bg-gray-100 text-gray-800';
};

// Get category icon (lucide-react icons)
export const getCategoryIcon = (category: string): string => {
  const icons: Record<string, string> = {
    traditional: 'Anchor',
    realism: 'Eye',
    tribal: 'Feather',
    watercolor: 'Droplets',
    geometric: 'Hexagon',
    lettering: 'Type',
    japanese: 'Dragon',
    blackwork: 'Moon',
    color: 'Palette',
    mini: 'Minimize',
    'neo-traditional': 'Star',
    'new-school': 'Zap',
    dotwork: 'Circle',
    script: 'PenTool',
    portrait: 'User',
    'cover-up': 'RefreshCw',
  };
  
  return icons[category] || 'Image';
};

// Format date to readable string
export const formatDate = (dateString: string | Date): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

// Format time
export const formatTime = (timeString: string): string => {
  const [hours, minutes] = timeString.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${minutes} ${ampm}`;
};

// Format currency
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

// Truncate text with ellipsis
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

// Generate initials from name
export const getInitials = (name: string): string => {
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .substring(0, 2);
};

// Check if value is empty
export const isEmpty = (value: any): boolean => {
  if (value === null || value === undefined) return true;
  if (typeof value === 'string') return value.trim().length === 0;
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === 'object') return Object.keys(value).length === 0;
  return false;
};
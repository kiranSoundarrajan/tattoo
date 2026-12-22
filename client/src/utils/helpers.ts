export const formatDate = (date: string | Date): string => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const formatTime = (time: string): string => {
  return new Date(`2000-01-01T${time}`).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
};

export const slugify = (text: string): string => {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

export const formatPrice = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(amount);
};

const CATEGORY_COLOR_MAP: Readonly<Record<string, string>> = {
  traditional: 'bg-red-100 text-red-800',
  realism: 'bg-blue-100 text-blue-800',
  tribal: 'bg-yellow-100 text-yellow-800',
  watercolor: 'bg-purple-100 text-purple-800',
  geometric: 'bg-green-100 text-green-800',
  lettering: 'bg-indigo-100 text-indigo-800',
  japanese: 'bg-pink-100 text-pink-800',
  blackwork: 'bg-gray-800 text-white',
  color: 'bg-orange-100 text-orange-800',
  mini: 'bg-teal-100 text-teal-800',
};

export const getCategoryColor = (category: string): string => {
  return CATEGORY_COLOR_MAP[category.toLowerCase()] || 'bg-gray-100 text-gray-800';
};

export const getString = (value: any): string => {
  if (typeof value === 'string') return value;
  if (value === null || value === undefined) return '';
  return String(value);
};

export const getNumber = (value: any): number => {
  if (typeof value === 'number') return value;
  if (typeof value === 'string') {
    const num = parseInt(value, 10);
    return isNaN(num) ? 0 : num;
  }
  return 0;
};

export const getStringArray = (value: any): string[] => {
  if (Array.isArray(value)) {
    return value.map(item => getString(item));
  }
  if (typeof value === 'string') {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) {
        return parsed.map(item => getString(item));
      }
    } catch {
      return value.split(',').map((item: string) => item.trim()).filter(Boolean);
    }
  }
  return [];
};
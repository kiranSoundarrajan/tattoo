export interface ServiceItem {
  id: string;
  title: string;
  slug: string;
  description: string;
  priceLabel: string;
  basePrice: number;
  duration: string;
  features: string[];
  popular: boolean;
  isActive: boolean;
  order: number;
  icon: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

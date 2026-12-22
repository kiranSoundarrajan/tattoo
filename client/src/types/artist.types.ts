export interface Artist {
  id: string;
  name: string;
  slug: string;
  title: string;
  bio: string;
  imageUrl: string;
  specialization: string[];
  experience: number;
  hourlyRate: number;
  rating: number;
  instagram?: string;
  facebook?: string;
  twitter?: string;
  isFeatured: boolean;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

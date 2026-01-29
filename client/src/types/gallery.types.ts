// src/types/gallery.types.ts
export type GalleryCategory = 
  | 'traditional' 
  | 'realism' 
  | 'tribal' 
  | 'watercolor' 
  | 'geometric' 
  | 'lettering' 
  | 'japanese'
  | 'blackwork'
  | 'color'
  | 'mini';

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: GalleryCategory;
  artistId?: string;
  artistName?: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  views?: number; // Add optional views
  likes?: number; // Add optional likes
}

export interface GalleryState {
  items: GalleryItem[];
  filteredItems: GalleryItem[];
  categories: GalleryCategory[];
  selectedCategory: GalleryCategory | 'all';
  loading: boolean;
  error: string | null;
}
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
  type: 'image' | 'video';
  category: string;
  artistId?: string;
  artistName?: string;
  tags: string[];
  views: number;
  likes: number;
  isFeatured: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface GalleryState {
  items: GalleryItem[];
  featured: GalleryItem[];
  categories: string[];
  loading: boolean;
  error: string | null;
  selectedCategory: string;
  currentItem: GalleryItem | null;
}

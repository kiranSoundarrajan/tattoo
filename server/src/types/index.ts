export interface IContact {
  id?: number;
  name: string;
  phone: string;
  email: string;
  message?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ILogin {
  email: string;
  password: string;
}

export interface IRegister {
  email: string;
  password: string;
  role?: 'admin' | 'user';
}

export interface IUser {
  id?: number;
  email: string;
  password?: string;
  role: 'admin' | 'user';
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IGalleryItem {
  id?: number;
  title: string;
  description?: string;
  imageUrl: string;
  type: 'image' | 'video';
  category: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IArtist {
  id?: number;
  name: string;
  bio: string;
  photoUrl: string;
  specialization: string[] | string; // Both formats support
  experience: number;
  instagram?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IJwtPayload {
  userId: number;
  email: string;
  role: string;
}

// For database operations
export interface IArtistCreate {
  name: string;
  bio: string;
  photoUrl: string;
  specialization: string; // Store as string in DB
  experience: number;
  instagram?: string;
}
export interface IContact {
  id?: string;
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
  id?: string;
  email: string;
  password?: string;
  role: 'admin' | 'user';
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IGalleryItem {
  id?: string;
  title: string;
  description?: string;
  imageUrl: string;
  type: 'image' | 'video';
  category: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IArtist {
  id?: string;
  name: string;
  bio: string;
  photoUrl: string;
  specialization: string[];
  experience: number;
  instagram?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IJwtPayload {
  userId: string;
  email: string;
  role: string;
}

// For database operations
export interface IArtistCreate {
  name: string;
  bio: string;
  photoUrl: string;
  specialization: string[];
  experience: number;
  instagram?: string;
}

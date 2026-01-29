// src/types/artist.types.ts
export interface Artist {
  id: string;
  name: string;
  slug: string;
  title: string;
  bio: string;
  specialization: string[];
  experience: number;
  instagram?: string;
  facebook?: string;
  twitter?: string;
  imageUrl: string;
  portfolio: string[];
  isFeatured: boolean;
  isActive: boolean;
  hourlyRate?: number;
  availability: AvailabilitySchedule[];
  createdAt?: string;
  updatedAt?: string;
}

export interface AvailabilitySchedule {
  day: string;
  slots: TimeSlot[];
}

export interface TimeSlot {
  start: string;
  end: string;
  isBooked: boolean;
}
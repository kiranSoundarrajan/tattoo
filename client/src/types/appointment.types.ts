export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface Appointment {
  id: string;
  artistId?: string;
  artistName: string;
  service: string;
  date: string;
  time: string;
  duration: number;
  estimatedCost: number;
  location: string;
  description: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  status: AppointmentStatus;
  createdAt: string;
  updatedAt?: string;
}

export interface AppointmentPayload {
  artistId: string;
  service: string;
  date: string;
  time: string;
  duration: number;
  location: string;
  description: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
}

export interface DashboardStats {
  counts: {
    totalArtists: number;
    totalGallery: number;
    totalServices: number;
    totalBookings: number;
    pendingBookings: number;
    totalContacts: number;
    unreadContacts: number;
    totalAdmins?: number;
    activeAdmins?: number;
  };
  recentBookings: Appointment[];
  recentContacts: ContactMessageSummary[];
}

interface ContactMessageSummary {
  id: string;
  name: string;
  email: string;
  subject: string;
  isRead: boolean;
  createdAt: string;
}

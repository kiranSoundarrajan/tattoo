export type AppointmentStatus = 
  | 'pending' 
  | 'confirmed' 
  | 'completed' 
  | 'cancelled' 
  | 'no-show';

export interface Appointment {
  id: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  artistId: string;
  artistName: string;
  date: string;
  time: string;
  duration: number;
  service: string;
  description?: string;
  status: AppointmentStatus;
  estimatedCost: number;
  depositPaid: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AppointmentFormData {
  artistId: string;
  date: string;
  time: string;
  duration: number;
  service: string;
  description?: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
}
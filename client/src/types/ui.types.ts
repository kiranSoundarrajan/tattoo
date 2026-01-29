export interface Notification {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
  duration?: number;
}

export interface ModalState {
  isOpen: boolean;
  type: string | null;
  data: any;
}

export interface Toast {
  id: string;
  title: string;
  description?: string;
  variant: 'default' | 'destructive';
}
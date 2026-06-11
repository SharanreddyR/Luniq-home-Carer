export type AppointmentStatus =
  | 'scheduled'
  | 'confirmed'
  | 'in_progress'
  | 'completed'
  | 'cancelled';

export interface Appointment {
  id: string;
  serviceId: string;
  serviceName: string;
  caregiverId: string;
  caregiverName: string;
  caregiverAvatar: string;
  date: string;
  startTime: string;
  endTime: string;
  duration: number;
  status: AppointmentStatus;
  location: string;
  notes?: string;
  price: number;
}

export interface AppointmentFilter {
  status?: AppointmentStatus;
  dateFrom?: string;
  dateTo?: string;
}

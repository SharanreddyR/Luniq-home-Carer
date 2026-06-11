import { mockApi } from './api/mockApi';
import type { Appointment, AppointmentFilter } from '@/types/appointment';

export const appointmentService = {
  getAll: (filter?: AppointmentFilter) => mockApi.getAppointments(filter),
  getById: (id: string) => mockApi.getAppointmentById(id),
  getUpcoming: async (): Promise<Appointment[]> => {
    const response = await mockApi.getAppointments();
    const today = new Date().toISOString().split('T')[0];
    return response.data
      .filter(
        (a) =>
          a.date >= today &&
          (a.status === 'scheduled' || a.status === 'confirmed'),
      )
      .sort((a, b) => a.date.localeCompare(b.date));
  },
  getToday: async (): Promise<Appointment[]> => {
    const response = await mockApi.getAppointments();
    const today = new Date().toISOString().split('T')[0];
    return response.data.filter((a) => a.date === today);
  },
};

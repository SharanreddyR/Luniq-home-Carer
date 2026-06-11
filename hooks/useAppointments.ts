import { useQuery } from '@tanstack/react-query';

import { appointmentService } from '@/services/appointmentService';
import type { AppointmentFilter } from '@/types/appointment';

export const APPOINTMENT_KEYS = {
  all: ['appointments'] as const,
  filtered: (filter?: AppointmentFilter) => ['appointments', filter] as const,
  detail: (id: string) => ['appointments', id] as const,
  upcoming: ['appointments', 'upcoming'] as const,
  today: ['appointments', 'today'] as const,
};

export function useAppointments(filter?: AppointmentFilter) {
  return useQuery({
    queryKey: APPOINTMENT_KEYS.filtered(filter),
    queryFn: async () => {
      const response = await appointmentService.getAll(filter);
      return response.data;
    },
  });
}

export function useAppointment(id: string) {
  return useQuery({
    queryKey: APPOINTMENT_KEYS.detail(id),
    queryFn: async () => {
      const response = await appointmentService.getById(id);
      return response.data;
    },
    enabled: !!id,
  });
}

export function useUpcomingAppointments() {
  return useQuery({
    queryKey: APPOINTMENT_KEYS.upcoming,
    queryFn: () => appointmentService.getUpcoming(),
  });
}

export function useTodayAppointments() {
  return useQuery({
    queryKey: APPOINTMENT_KEYS.today,
    queryFn: () => appointmentService.getToday(),
  });
}

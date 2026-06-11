import { useQuery } from '@tanstack/react-query';

import { bookingService } from '@/services/bookingService';
import type { BookingType, ServiceId } from '@/types/serviceBooking';

export const BOOKING_KEYS = {
  service: (id: ServiceId) => ['booking', 'service', id] as const,
  providers: (id: ServiceId, location?: string, bookingType?: BookingType) =>
    ['booking', 'providers', id, location, bookingType] as const,
  slots: (date: string) => ['booking', 'slots', date] as const,
  allServices: ['booking', 'services'] as const,
};

export function useService(id: ServiceId) {
  return useQuery({
    queryKey: BOOKING_KEYS.service(id),
    queryFn: async () => {
      const res = await bookingService.getService(id);
      return res.data;
    },
    enabled: !!id,
  });
}

export function useServiceProviders(
  serviceId: ServiceId,
  location?: string,
  bookingType?: BookingType,
) {
  return useQuery({
    queryKey: BOOKING_KEYS.providers(serviceId, location, bookingType),
    queryFn: async () => {
      const res = await bookingService.getProviders(serviceId, location, bookingType);
      return res.data;
    },
    enabled: !!serviceId,
  });
}

export function useTimeSlots(date: string) {
  return useQuery({
    queryKey: BOOKING_KEYS.slots(date),
    queryFn: async () => {
      const res = await bookingService.getTimeSlots(date);
      return res.data;
    },
    enabled: !!date,
  });
}

export function useAllServices() {
  return useQuery({
    queryKey: BOOKING_KEYS.allServices,
    queryFn: async () => {
      const res = await bookingService.getAllServices();
      return res.data;
    },
  });
}

export function useEquipmentCatalog() {
  return useQuery({
    queryKey: ['booking', 'equipment-catalog'] as const,
    queryFn: async () => {
      const res = await bookingService.getEquipmentCatalog();
      return res.data;
    },
  });
}

export function useMedicinesCatalog() {
  return useQuery({
    queryKey: ['booking', 'medicines-catalog'] as const,
    queryFn: async () => {
      const res = await bookingService.getMedicinesCatalog();
      return res.data;
    },
  });
}

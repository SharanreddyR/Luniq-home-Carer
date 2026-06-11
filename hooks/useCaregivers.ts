import { useQuery } from '@tanstack/react-query';

import { careService } from '@/services/careService';

export const CAREGIVER_KEYS = {
  all: ['caregivers'] as const,
  detail: (id: string) => ['caregivers', id] as const,
  services: ['services'] as const,
};

export function useCaregivers() {
  return useQuery({
    queryKey: CAREGIVER_KEYS.all,
    queryFn: async () => {
      const response = await careService.getCaregivers();
      return response.data;
    },
  });
}

export function useCaregiver(id: string) {
  return useQuery({
    queryKey: CAREGIVER_KEYS.detail(id),
    queryFn: async () => {
      const response = await careService.getCaregiverById(id);
      return response.data;
    },
    enabled: !!id,
  });
}

export function useServices() {
  return useQuery({
    queryKey: CAREGIVER_KEYS.services,
    queryFn: async () => {
      const response = await careService.getServices();
      return response.data;
    },
  });
}

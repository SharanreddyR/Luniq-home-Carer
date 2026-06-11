import { mockApi } from './api/mockApi';
import type { Caregiver, CareService } from '@/types/care';

export const careService = {
  getCaregivers: () => mockApi.getCaregivers(),
  getCaregiverById: (id: string) => mockApi.getCaregiverById(id),
  getServices: () => mockApi.getServices(),
  getPopularServices: async (): Promise<CareService[]> => {
    const response = await mockApi.getServices();
    return response.data.filter((s) => s.isPopular);
  },
  getTopRatedCaregivers: async (limit = 3): Promise<Caregiver[]> => {
    const response = await mockApi.getCaregivers();
    return [...response.data]
      .sort((a, b) => b.rating - a.rating)
      .slice(0, limit);
  },
};

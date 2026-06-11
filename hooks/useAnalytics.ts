import { useQuery } from '@tanstack/react-query';

import { analyticsService } from '@/services/analyticsService';

export const ANALYTICS_KEYS = {
  all: ['analytics'] as const,
};

export function useAnalytics() {
  return useQuery({
    queryKey: ANALYTICS_KEYS.all,
    queryFn: async () => {
      const response = await analyticsService.getAnalytics();
      return response.data;
    },
  });
}

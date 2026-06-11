import { useQuery } from '@tanstack/react-query';

import { dashboardService } from '@/services/dashboardService';

export const DASHBOARD_KEYS = {
  all: ['dashboard'] as const,
};

export function useDashboard() {
  return useQuery({
    queryKey: DASHBOARD_KEYS.all,
    queryFn: async () => {
      const response = await dashboardService.getDashboard();
      return response.data;
    },
  });
}

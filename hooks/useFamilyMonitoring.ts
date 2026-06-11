import { useQuery } from '@tanstack/react-query';

import { familyMonitoringService } from '@/services/familyMonitoringService';

export const FAMILY_MONITORING_KEYS = {
  dashboard: ['family-monitoring'] as const,
};

export function useFamilyMonitoring() {
  return useQuery({
    queryKey: FAMILY_MONITORING_KEYS.dashboard,
    queryFn: async () => {
      const res = await familyMonitoringService.getDashboard();
      return res.data;
    },
    refetchInterval: 30000,
  });
}

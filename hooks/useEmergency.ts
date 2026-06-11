import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import { emergencyService } from '@/services/emergencyService';

export const EMERGENCY_KEYS = {
  healthCard: ['emergency', 'health-card'] as const,
  tracking: ['emergency', 'tracking'] as const,
};

export function useEmergencyHealthCard() {
  return useQuery({
    queryKey: EMERGENCY_KEYS.healthCard,
    queryFn: async () => {
      const res = await emergencyService.getHealthCard();
      return res.data;
    },
  });
}

export function useAmbulanceTracking(enabled = true) {
  return useQuery({
    queryKey: EMERGENCY_KEYS.tracking,
    queryFn: async () => {
      const res = await emergencyService.getAmbulanceTracking();
      return res.data;
    },
    enabled,
    refetchInterval: 5000,
  });
}

export function useDispatchAmbulance() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => emergencyService.dispatchAmbulance(),
    onSuccess: (res) => {
      queryClient.setQueryData(EMERGENCY_KEYS.tracking, res.data);
    },
  });
}

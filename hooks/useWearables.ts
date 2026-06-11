import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import { wearableService } from '@/services/wearableService';
import { useWearableStore } from '@/store/useWearableStore';
import {
  applyWearableConnectionState,
  filterAvailablePairableDevices,
} from '@/utils/wearables';

export const WEARABLE_KEYS = {
  dashboard: ['wearables', 'dashboard'] as const,
  devices: ['wearables', 'devices'] as const,
  pairable: ['wearables', 'pairable'] as const,
  fallHistory: ['wearables', 'fall-history'] as const,
  alerts: ['wearables', 'alerts'] as const,
};

export function useWearableDashboard() {
  return useQuery({
    queryKey: WEARABLE_KEYS.dashboard,
    queryFn: async () => {
      const res = await wearableService.getDashboard();
      return res.data;
    },
    refetchInterval: 30000,
  });
}

export function usePairableDevices() {
  const pairedDeviceIds = useWearableStore((s) => s.pairedDeviceIds);

  const query = useQuery({
    queryKey: WEARABLE_KEYS.pairable,
    queryFn: async () => {
      const res = await wearableService.getPairableDevices();
      return res.data;
    },
  });

  const data = query.data
    ? filterAvailablePairableDevices(query.data, pairedDeviceIds)
    : undefined;

  return { ...query, data };
}

export function useFallHistory() {
  return useQuery({
    queryKey: WEARABLE_KEYS.fallHistory,
    queryFn: async () => {
      const res = await wearableService.getFallHistory();
      return res.data;
    },
  });
}

export function useWearableAlerts() {
  return useQuery({
    queryKey: WEARABLE_KEYS.alerts,
    queryFn: async () => {
      const res = await wearableService.getAlerts();
      return res.data;
    },
    refetchInterval: 15000,
  });
}

export function usePairDevice() {
  const queryClient = useQueryClient();
  const pairDeviceInStore = useWearableStore((s) => s.pairDevice);
  const setBluetoothEnabled = useWearableStore((s) => s.setBluetoothEnabled);

  return useMutation({
    mutationFn: async (deviceId: string) => {
      const res = await wearableService.pairDevice(deviceId);
      return res.data;
    },
    onSuccess: (_, deviceId) => {
      setBluetoothEnabled(true);
      pairDeviceInStore(deviceId);
      queryClient.invalidateQueries({ queryKey: WEARABLE_KEYS.dashboard });
      queryClient.invalidateQueries({ queryKey: WEARABLE_KEYS.devices });
      queryClient.invalidateQueries({ queryKey: WEARABLE_KEYS.pairable });
    },
  });
}

import wearablesData from '@/mock-data/wearables.json';
import { mockRequest } from './api/client';
import type {
  FallEvent,
  PairableDevice,
  WearableAlert,
  WearableDashboardData,
  WearableDeviceDetail,
} from '@/types/wearables';
import type { ApiResponse } from '@/types';

interface WearablesMockData extends WearableDashboardData {
  pairableDevices: PairableDevice[];
}

const data = wearablesData as WearablesMockData;

export const wearableService = {
  getDashboard: async (): Promise<ApiResponse<WearableDashboardData>> => {
    const { pairableDevices: _, ...dashboard } = data;
    const result = await mockRequest(dashboard);
    return { data: result, success: true };
  },

  getPairableDevices: async (): Promise<ApiResponse<PairableDevice[]>> => {
    const result = await mockRequest(data.pairableDevices);
    return { data: result, success: true };
  },

  getFallHistory: async (): Promise<ApiResponse<FallEvent[]>> => {
    const result = await mockRequest(data.recentFalls);
    return { data: result, success: true };
  },

  getAlerts: async (): Promise<ApiResponse<WearableAlert[]>> => {
    const result = await mockRequest(data.alerts);
    return { data: result, success: true };
  },

  getDevices: async (): Promise<ApiResponse<WearableDeviceDetail[]>> => {
    const result = await mockRequest(data.devices);
    return { data: result, success: true };
  },

  pairDevice: async (deviceId: string): Promise<ApiResponse<{ success: boolean }>> => {
    await mockRequest(null, { delay: 2000 });
    return { data: { success: true }, success: true };
  },
};

import familyData from '@/mock-data/family-monitoring.json';
import { mockRequest } from './api/client';
import type { FamilyMonitoringData } from '@/types/familyMonitoring';
import type { ApiResponse } from '@/types';

export const familyMonitoringService = {
  getDashboard: async (): Promise<ApiResponse<FamilyMonitoringData>> => {
    const data = await mockRequest(familyData as FamilyMonitoringData);
    return { data, success: true };
  },
};

import dashboardData from '@/mock-data/dashboard.json';
import { mockRequest } from './api/client';
import type { DashboardData } from '@/types/dashboard';
import type { ApiResponse } from '@/types';

export const dashboardService = {
  getDashboard: async (): Promise<ApiResponse<DashboardData>> => {
    const data = await mockRequest(dashboardData as DashboardData);
    return { data, success: true };
  },
};

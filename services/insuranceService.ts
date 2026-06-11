import insuranceData from '@/mock-data/insurance.json';
import { mockRequest } from './api/client';
import type { UserInsurance } from '@/types/insurance';
import type { ApiResponse } from '@/types';

export const insuranceService = {
  getLinkedInsurance: async (userId: string): Promise<ApiResponse<UserInsurance | null>> => {
    const record = insuranceData as UserInsurance;
    const data =
      record.userId === userId ? await mockRequest(record) : null;
    return { data, success: true };
  },
};

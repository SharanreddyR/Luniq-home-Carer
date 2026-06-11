import emergencyData from '@/mock-data/emergency.json';
import { mockRequest } from './api/client';
import type { EmergencyHealthCard, AmbulanceTracking } from '@/types/emergency';
import type { ApiResponse } from '@/types';

export const emergencyService = {
  getHealthCard: async (): Promise<ApiResponse<EmergencyHealthCard>> => {
    const data = await mockRequest(emergencyData.healthCard as EmergencyHealthCard);
    return { data, success: true };
  },

  getAmbulanceTracking: async (): Promise<ApiResponse<AmbulanceTracking>> => {
    const data = await mockRequest(
      emergencyData.ambulanceTracking as AmbulanceTracking,
      { delay: 400 },
    );
    return { data, success: true };
  },

  dispatchAmbulance: async (): Promise<ApiResponse<AmbulanceTracking>> => {
    const data = await mockRequest(
      {
        ...emergencyData.ambulanceTracking,
        status: 'dispatched',
        etaMinutes: 12,
        eta: '12 min',
      } as AmbulanceTracking,
      { delay: 800 },
    );
    return { data, success: true };
  },
};

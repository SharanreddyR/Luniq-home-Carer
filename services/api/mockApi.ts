import { mockRequest } from './client';
import {
  mockUser,
  mockCaregivers,
  mockServices,
  mockAppointments,
  mockAnalytics,
} from '@/mock-data';
import type { ApiResponse } from '@/types';
import type { User } from '@/types/user';
import type { Caregiver, CareService } from '@/types/care';
import type { Appointment, AppointmentFilter } from '@/types/appointment';
import type { AnalyticsData } from '@/types/analytics';

function wrapResponse<T>(data: T): ApiResponse<T> {
  return { data, success: true };
}

export const mockApi = {
  getUser: async (): Promise<ApiResponse<User>> => {
    const data = await mockRequest(mockUser);
    return wrapResponse(data);
  },

  getCaregivers: async (): Promise<ApiResponse<Caregiver[]>> => {
    const data = await mockRequest(mockCaregivers);
    return wrapResponse(data);
  },

  getCaregiverById: async (id: string): Promise<ApiResponse<Caregiver>> => {
    const caregiver = mockCaregivers.find((c) => c.id === id);
    if (!caregiver) throw new Error(`Caregiver ${id} not found`);
    const data = await mockRequest(caregiver);
    return wrapResponse(data);
  },

  getServices: async (): Promise<ApiResponse<CareService[]>> => {
    const data = await mockRequest(mockServices);
    return wrapResponse(data);
  },

  getAppointments: async (
    filter?: AppointmentFilter,
  ): Promise<ApiResponse<Appointment[]>> => {
    let appointments = [...mockAppointments];

    if (filter?.status) {
      appointments = appointments.filter((a) => a.status === filter.status);
    }

    const data = await mockRequest(appointments);
    return wrapResponse(data);
  },

  getAppointmentById: async (id: string): Promise<ApiResponse<Appointment>> => {
    const appointment = mockAppointments.find((a) => a.id === id);
    if (!appointment) throw new Error(`Appointment ${id} not found`);
    const data = await mockRequest(appointment);
    return wrapResponse(data);
  },

  getAnalytics: async (): Promise<ApiResponse<AnalyticsData>> => {
    const data = await mockRequest(mockAnalytics);
    return wrapResponse(data);
  },
};

import providersData from '@/mock-data/providers.json';
import equipmentCatalog from '@/mock-data/equipment-catalog.json';
import medicinesCatalog from '@/mock-data/medicines-catalog.json';
import { HEALTHCARE_SERVICES } from '@/constants/services';
import { mockRequest } from './api/client';
import type {
  BookingType,
  ServiceId,
  ServiceProvider,
  ServiceConfig,
  TimeSlot,
  CatalogProduct,
} from '@/types/serviceBooking';
import { filterProvidersByBookingType } from '@/utils/booking';
import type { ApiResponse } from '@/types';

const TIME_SLOTS: TimeSlot[] = [
  { id: 's1', time: '08:00', available: true },
  { id: 's2', time: '09:00', available: true },
  { id: 's3', time: '10:00', available: false },
  { id: 's4', time: '11:00', available: true },
  { id: 's5', time: '12:00', available: true },
  { id: 's6', time: '14:00', available: true },
  { id: 's7', time: '15:00', available: false },
  { id: 's8', time: '16:00', available: true },
  { id: 's9', time: '17:00', available: true },
  { id: 's10', time: '18:00', available: true },
];

export const bookingService = {
  getService: async (id: ServiceId): Promise<ApiResponse<ServiceConfig>> => {
    const service = HEALTHCARE_SERVICES[id];
    if (!service) throw new Error(`Service ${id} not found`);
    const data = await mockRequest(service);
    return { data, success: true };
  },

  getProviders: async (
    serviceId: ServiceId,
    location?: string,
    bookingType?: BookingType,
  ): Promise<ApiResponse<ServiceProvider[]>> => {
    let providers = (providersData as ServiceProvider[]).filter(
      (p) => p.serviceId === serviceId,
    );
    if (bookingType) {
      providers = filterProvidersByBookingType(providers, bookingType);
    }
    if (location) {
      providers = providers.sort((a, b) => {
        const distA = parseFloat(a.distance) || 999;
        const distB = parseFloat(b.distance) || 999;
        return distA - distB;
      });
    }
    const data = await mockRequest(providers);
    return { data, success: true };
  },

  getTimeSlots: async (date: string): Promise<ApiResponse<TimeSlot[]>> => {
    const data = await mockRequest(TIME_SLOTS, { delay: 300 });
    return { data, success: true };
  },

  getAllServices: async (): Promise<ApiResponse<ServiceConfig[]>> => {
    const data = await mockRequest(Object.values(HEALTHCARE_SERVICES));
    return { data, success: true };
  },

  getEquipmentCatalog: async (): Promise<ApiResponse<CatalogProduct[]>> => {
    const data = await mockRequest(equipmentCatalog as CatalogProduct[]);
    return { data, success: true };
  },

  getMedicinesCatalog: async (): Promise<ApiResponse<CatalogProduct[]>> => {
    const data = await mockRequest(medicinesCatalog as CatalogProduct[]);
    return { data, success: true };
  },
};

export const CATALOG_SERVICE_IDS: ServiceId[] = [
  'medical-equipment-rental',
  'medical-equipment-purchase',
  'medicine-purchase',
];

export const BUY_SERVICE_IDS: ServiceId[] = [
  'medical-equipment-purchase',
  'medicine-purchase',
];

export const INSTANT_BOOKING_SERVICES: ServiceId[] = [
  'nurse-at-home',
  'doctor-home-visit',
  'physiotherapy',
  'caretaker-booking',
  'lab-test-at-home',
];

export const VIDEO_CONSULT_SERVICE_ID = 'video-consultation' as const;

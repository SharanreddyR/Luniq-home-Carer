import { create } from 'zustand';

import type { BookingType, CatalogMode, ServiceId } from '@/types/serviceBooking';

export const DEFAULT_LOCATION = '';

interface BookingState {
  serviceId: ServiceId | null;
  providerId: string | null;
  location: string;
  selectedDate: string | null;
  selectedSlot: string | null;
  bookingType: BookingType;
  catalogMode: CatalogMode;
  selectedProductId: string | null;
  setServiceId: (id: ServiceId) => void;
  setProviderId: (id: string | null) => void;
  setLocation: (location: string) => void;
  setSelectedDate: (date: string | null) => void;
  setSelectedSlot: (slot: string | null) => void;
  setBookingType: (type: BookingType) => void;
  setCatalogMode: (mode: CatalogMode) => void;
  setSelectedProductId: (id: string | null) => void;
  reset: () => void;
}

export const useBookingStore = create<BookingState>((set) => ({
  serviceId: null,
  providerId: null,
  location: DEFAULT_LOCATION,
  selectedDate: null,
  selectedSlot: null,
  bookingType: 'instant',
  catalogMode: 'rent',
  selectedProductId: null,
  setServiceId: (id) => set({ serviceId: id }),
  setProviderId: (id) => set({ providerId: id }),
  setLocation: (location) => set({ location }),
  setSelectedDate: (date) => set({ selectedDate: date }),
  setSelectedSlot: (slot) => set({ selectedSlot: slot }),
  setBookingType: (type) => set({ bookingType: type }),
  setCatalogMode: (mode) => set({ catalogMode: mode }),
  setSelectedProductId: (id) => set({ selectedProductId: id }),
  reset: () =>
    set({
      serviceId: null,
      providerId: null,
      location: DEFAULT_LOCATION,
      selectedDate: null,
      selectedSlot: null,
      bookingType: 'instant',
      catalogMode: 'rent',
      selectedProductId: null,
    }),
}));

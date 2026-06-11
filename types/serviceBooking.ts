export type ServiceId =
  | 'nurse-at-home'
  | 'doctor-home-visit'
  | 'video-consultation'
  | 'physiotherapy'
  | 'caretaker-booking'
  | 'lab-test-at-home'
  | 'medical-equipment-rental'
  | 'medical-equipment-purchase'
  | 'medicine-purchase'
  | 'ambulance-booking';

export type CatalogMode = 'rent' | 'buy';

export type BookingType = 'instant' | 'scheduled';

export interface CatalogProduct {
  id: string;
  name: string;
  category: string;
  icon: string;
  imageUrl: string;
  brand: string;
  description: string;
  rentPricePerDay?: number;
  purchasePrice?: number;
  mrp?: number;
  discount?: number;
  inStock: boolean;
  isGeneric?: boolean;
  requiresPrescription?: boolean;
  unit?: string;
}

export type ProviderAvailability = 'available' | 'busy' | 'offline';

export interface ServiceConfig {
  id: ServiceId;
  name: string;
  shortName: string;
  description: string;
  longDescription: string;
  icon: string;
  gradient: [string, string];
  accentColor: string;
  bgColor: string;
  basePrice: number;
  duration: string;
  features: string[];
  includes: string[];
}

export interface ServiceProvider {
  id: string;
  serviceId: ServiceId;
  name: string;
  title: string;
  avatar: string;
  rating: number;
  reviewCount: number;
  distance: string;
  availability: ProviderAvailability;
  nextSlot: string;
  hourlyRate: number;
  instantRate?: number;
  scheduledRate?: number;
  bookingModes?: BookingType[];
  experience: number;
  languages: string[];
  isVerified: boolean;
  specialties: string[];
}

export interface TimeSlot {
  id: string;
  time: string;
  available: boolean;
}

export interface ServiceBookingState {
  service: ServiceConfig;
  providers: ServiceProvider[];
  selectedProviderId: string | null;
  selectedDate: string | null;
  selectedSlot: string | null;
  location: string;
}

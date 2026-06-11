export type CareServiceCategory =
  | 'personal_care'
  | 'medical'
  | 'companionship'
  | 'housekeeping'
  | 'therapy'
  | 'nutrition';

export interface CareService {
  id: string;
  name: string;
  description: string;
  category: CareServiceCategory;
  duration: number;
  price: number;
  icon: string;
  rating: number;
  reviewCount: number;
  isPopular: boolean;
}

export interface Caregiver {
  id: string;
  firstName: string;
  lastName: string;
  avatar: string;
  title: string;
  specialties: string[];
  rating: number;
  reviewCount: number;
  experience: number;
  hourlyRate: number;
  availability: CaregiverAvailability;
  certifications: string[];
  languages: string[];
  bio: string;
  isVerified: boolean;
}

export interface CaregiverAvailability {
  monday: string[];
  tuesday: string[];
  wednesday: string[];
  thursday: string[];
  friday: string[];
  saturday: string[];
  sunday: string[];
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  avatar: string;
  dateOfBirth: string;
  address: string;
  emergencyContact: EmergencyContact;
  healthProfile: HealthProfile;
  memberSince: string;
  hasInsurance?: boolean;
}

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
}

export interface HealthProfile {
  bloodType: string;
  allergies: string[];
  conditions: string[];
  medications: string[];
  mobilityLevel: 'independent' | 'assisted' | 'limited';
}

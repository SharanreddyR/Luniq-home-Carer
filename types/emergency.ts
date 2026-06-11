export interface EmergencyContactEntry {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  avatar?: string;
  isPrimary: boolean;
}

export interface EmergencyHealthCard {
  bloodGroup: string;
  allergies: string[];
  conditions: string[];
  medications: string[];
  emergencyContacts: EmergencyContactEntry[];
  insurance: {
    provider: string;
    policyNumber: string;
    groupNumber: string;
    validUntil: string;
  };
  organDonor: boolean;
  mobilityNotes: string;
}

export interface AmbulanceTracking {
  id: string;
  status: 'dispatched' | 'en_route' | 'arriving' | 'arrived';
  ambulanceName: string;
  driverName: string;
  driverPhone: string;
  eta: string;
  etaMinutes: number;
  distance: string;
  currentLocation: string;
  destination: string;
  vehicleNumber: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export type SOSActionId =
  | 'call-ambulance'
  | 'emergency-doctor'
  | 'video-consultation'
  | 'share-location'
  | 'share-medical-records';

export interface SOSAction {
  id: SOSActionId;
  label: string;
  subtitle: string;
  icon: string;
  route?: string;
  isPrimary?: boolean;
}

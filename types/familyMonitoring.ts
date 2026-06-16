export type PatientStatus = 'stable' | 'attention' | 'critical';
export type AlertSeverity = 'info' | 'warning' | 'critical';

export interface PatientVitals {
  bloodPressure: { systolic: number; diastolic: number; unit: string };
  heartRate: { value: number; unit: string };
  oxygen: { value: number; unit: string };
  temperature: { value: number; unit: string };
  ecg: { value: string; unit: string };
}

export interface PatientMetrics {
  medicationAdherence: number;
  nurseAttendance: number;
  healthScore: number;
}

export interface CaregiverLocation {
  name: string;
  role: string;
  avatar: string;
  status: 'on_site' | 'en_route' | 'off_duty';
  location: string;
  lastUpdated: string;
  distance?: string;
}

export interface FamilyAlert {
  id: string;
  title: string;
  message: string;
  severity: AlertSeverity;
  timestamp: string;
  isRead: boolean;
}

export interface FamilyActivity {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  type: 'vitals' | 'medication' | 'visit' | 'alert' | 'activity';
  icon: string;
}

export interface PatientProfile {
  id: string;
  name: string;
  relationship: string;
  avatar: string;
  age: number;
  status: PatientStatus;
  vitals: PatientVitals;
  metrics: PatientMetrics;
  caregiver: CaregiverLocation;
  weeklyHeartRate: { day: string; value: number }[];
  weeklyBP: { day: string; systolic: number; diastolic: number }[];
  activities: FamilyActivity[];
}

export interface FamilyMonitoringData {
  monitoredBy: string;
  lastSync: string;
  patients: PatientProfile[];
  alerts: FamilyAlert[];
}

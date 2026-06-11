export type DeviceType = 'smartwatch' | 'bp_monitor' | 'fitness_tracker' | 'fall_detector' | 'pulse_oximeter';
export type ConnectionStatus = 'connected' | 'disconnected' | 'pairing' | 'low_battery';
export type SignalStrength = 'excellent' | 'good' | 'fair' | 'weak' | 'none';
export type WearableAlertSeverity = 'info' | 'warning' | 'critical' | 'emergency';
export type FallEventStatus = 'detected' | 'false_alarm' | 'responded' | 'escalated';

export type PairingMethod = 'bluetooth' | 'wifi' | 'nfc';

export interface WearableDeviceDetail {
  id: string;
  name: string;
  type: DeviceType;
  brand: string;
  model: string;
  icon: string;
  color: string;
  bgColor: string;
  status: ConnectionStatus;
  battery: number;
  signal: SignalStrength;
  lastSync: string;
  firmware: string;
  serialNumber: string;
  isPrimary: boolean;
  features: string[];
  pairingMethod: PairingMethod;
}

export interface LiveVital {
  id: string;
  label: string;
  value: string;
  unit: string;
  status: 'normal' | 'elevated' | 'low' | 'critical';
  source: string;
  updatedAt: string;
  icon: string;
}

export interface FallEvent {
  id: string;
  timestamp: string;
  location: string;
  deviceName: string;
  status: FallEventStatus;
  responseTime?: string;
  respondedBy?: string;
  severity: WearableAlertSeverity;
  description: string;
}

export interface WearableAlert {
  id: string;
  title: string;
  message: string;
  severity: WearableAlertSeverity;
  type: 'fall' | 'battery' | 'disconnect' | 'vital' | 'emergency' | 'system';
  timestamp: string;
  deviceId?: string;
  deviceName?: string;
  isRead: boolean;
  actionLabel?: string;
}

export interface PairableDevice {
  id: string;
  name: string;
  type: DeviceType;
  brand: string;
  icon: string;
  color: string;
  bgColor: string;
  isAvailable: boolean;
  pairingMethod: PairingMethod;
  deviceRefId?: string;
}

export interface WearableDashboardData {
  patientName: string;
  devices: WearableDeviceDetail[];
  liveVitals: LiveVital[];
  recentFalls: FallEvent[];
  alerts: WearableAlert[];
  fallDetectionEnabled: boolean;
  emergencyContactsNotified: number;
  lastFallCheck: string;
}

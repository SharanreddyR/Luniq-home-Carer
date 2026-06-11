import type { SOSAction } from '@/types/emergency';

/** Emergency-only color palette */
export const EMERGENCY_COLORS = {
  primary: '#EB5757',
  primaryDark: '#C53030',
  primaryLight: '#FDEEEE',
  accent: '#DC2626',
  background: '#FFF5F5',
  card: '#FFFFFF',
  text: '#1F2937',
  textMuted: '#6B7280',
  success: '#27AE60',
  white: '#FFFFFF',
} as const;

export const EMERGENCY_ROUTES = {
  DASHBOARD: '/emergency',
  HEALTH_CARD: '/emergency/health-card',
  TRACKING: '/emergency/tracking',
  CONTACTS: '/emergency/contacts',
} as const;

export const SOS_ACTIONS: SOSAction[] = [
  {
    id: 'call-ambulance',
    label: 'Call Ambulance',
    subtitle: 'Request emergency transport',
    icon: 'ambulance',
    route: '/emergency/tracking',
    isPrimary: true,
  },
  {
    id: 'emergency-doctor',
    label: 'Emergency Doctor',
    subtitle: 'Connect with on-call physician',
    icon: 'doctor',
    route: '/services/doctor-home-visit',
  },
  {
    id: 'video-consultation',
    label: 'Video Consultation',
    subtitle: 'Instant emergency video call',
    icon: 'video',
    route: '/services/video-consultation',
  },
  {
    id: 'share-location',
    label: 'Share Location',
    subtitle: 'Send GPS to emergency contacts',
    icon: 'location',
  },
  {
    id: 'share-medical-records',
    label: 'Share Medical Records',
    subtitle: 'Send health card to responders',
    icon: 'records',
    route: '/emergency/health-card',
  },
];

export const MIN_SOS_TOUCH_TARGET = 72;

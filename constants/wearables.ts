import type { SignalStrength } from '@/types/wearables';

/** Modern healthcare IoT palette */
export const IOT_COLORS = {
  background: '#F0F4F8',
  surface: '#FFFFFF',
  surfaceDark: '#1E293B',
  border: '#E2E8F0',
  text: '#0F172A',
  textSecondary: '#64748B',
  textMuted: '#94A3B8',
  primary: '#0891B2',
  primaryLight: '#E0F7FA',
  accent: '#06B6D4',
  connected: '#10B981',
  connectedLight: '#D1FAE5',
  warning: '#F59E0B',
  warningLight: '#FEF3C7',
  danger: '#EF4444',
  dangerLight: '#FEE2E2',
  emergency: '#DC2626',
  signal: '#22D3EE',
  battery: '#34D399',
  batteryLow: '#FBBF24',
  batteryCritical: '#EF4444',
  gradient: ['#0F172A', '#0891B2'] as const,
} as const;

export const SIGNAL_BARS: Record<SignalStrength, number> = {
  excellent: 4,
  good: 3,
  fair: 2,
  weak: 1,
  none: 0,
};

export const SIGNAL_LABELS: Record<SignalStrength, string> = {
  excellent: 'Excellent',
  good: 'Good',
  fair: 'Fair',
  weak: 'Weak',
  none: 'No Signal',
};

export const WEARABLE_ROUTES = {
  DASHBOARD: '/wearables',
  PAIRING: '/wearables/pairing',
  FALL_HISTORY: '/wearables/fall-history',
  ALERTS: '/wearables/alerts',
} as const;

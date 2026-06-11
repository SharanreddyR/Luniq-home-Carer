import { APP_COLORS } from '@/constants/appColors';
import type { ServiceId } from '@/types/serviceBooking';

export interface ServiceTheme {
  accent: string;
  accentLight: string;
  screenBg: string;
  chipBg: string;
}

const LIGHT_THEME: ServiceTheme = {
  accent: APP_COLORS.accent,
  accentLight: APP_COLORS.accentLight,
  screenBg: APP_COLORS.screenBg,
  chipBg: APP_COLORS.chipBg,
};

export const SERVICE_THEMES: Record<ServiceId, ServiceTheme> = {
  'nurse-at-home': LIGHT_THEME,
  'doctor-home-visit': LIGHT_THEME,
  'video-consultation': LIGHT_THEME,
  'physiotherapy': LIGHT_THEME,
  'caretaker-booking': LIGHT_THEME,
  'lab-test-at-home': LIGHT_THEME,
  'medical-equipment-rental': LIGHT_THEME,
  'medical-equipment-purchase': LIGHT_THEME,
  'medicine-purchase': LIGHT_THEME,
  'ambulance-booking': LIGHT_THEME,
};

export function getServiceTheme(serviceId: ServiceId): ServiceTheme {
  return SERVICE_THEMES[serviceId] ?? LIGHT_THEME;
}

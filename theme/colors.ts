/** Luniq HomeCare — Premium Healthcare Design System */

export const brand = {
  primary: '#2F80ED',
  primaryLight: '#EBF3FE',
  primaryDark: '#1A5FBD',
  secondary: '#56CCF2',
  secondaryLight: '#E8F7FD',
  success: '#27AE60',
  successLight: '#E8F8EF',
  warning: '#F2C94C',
  warningLight: '#FEF9E8',
  danger: '#EB5757',
  dangerLight: '#FDEEEE',
  background: '#F7FAFC',
  card: '#FFFFFF',
  border: '#E5E7EB',
  textPrimary: '#1F2937',
  textSecondary: '#6B7280',
  textMuted: '#9CA3AF',
  white: '#FFFFFF',
  black: '#000000',
} as const;

export const palette = {
  primary: {
    50: '#EBF3FE',
    100: '#D6E7FD',
    200: '#A8CFFB',
    300: '#7AB7F9',
    400: '#4C9FF7',
    500: '#2F80ED',
    600: '#1A5FBD',
    700: '#144A8E',
    800: '#0E3560',
    900: '#082032',
  },
  secondary: {
    50: '#E8F7FD',
    100: '#D1EFFB',
    200: '#A3DFF7',
    300: '#75CFF3',
    400: '#56CCF2',
    500: '#2BB8E8',
    600: '#1A9AC7',
    700: '#147A9E',
    800: '#0E5A75',
    900: '#083A4C',
  },
} as const;

export const lightColors = {
  background: brand.background,
  surface: brand.card,
  surfaceElevated: brand.card,
  text: brand.textPrimary,
  textSecondary: brand.textSecondary,
  textMuted: brand.textMuted,
  border: brand.border,
  primary: brand.primary,
  primaryLight: brand.primaryLight,
  secondary: brand.secondary,
  accent: brand.secondary,
  success: brand.success,
  warning: brand.warning,
  error: brand.danger,
  info: brand.primary,
  tabBar: brand.card,
  tabBarActive: brand.primary,
  tabBarInactive: brand.textMuted,
  card: brand.card,
  overlay: 'rgba(31, 41, 55, 0.45)',
} as const;

export const darkColors = {
  background: '#111827',
  surface: '#1F2937',
  surfaceElevated: '#374151',
  text: '#F9FAFB',
  textSecondary: '#D1D5DB',
  textMuted: '#9CA3AF',
  border: '#374151',
  primary: '#4C9FF7',
  primaryLight: '#1E3A5F',
  secondary: '#56CCF2',
  accent: '#56CCF2',
  success: '#34D399',
  warning: '#FBBF24',
  error: '#F87171',
  info: '#4C9FF7',
  tabBar: '#1F2937',
  tabBarActive: '#4C9FF7',
  tabBarInactive: '#9CA3AF',
  card: '#1F2937',
  overlay: 'rgba(0, 0, 0, 0.6)',
} as const;

export type ThemeColors = {
  background: string;
  surface: string;
  surfaceElevated: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  border: string;
  primary: string;
  primaryLight: string;
  secondary: string;
  accent: string;
  success: string;
  warning: string;
  error: string;
  info: string;
  tabBar: string;
  tabBarActive: string;
  tabBarInactive: string;
  card: string;
  overlay: string;
};

export const statusColors = {
  scheduled: { bg: '#EBF3FE', text: '#2F80ED', dot: '#2F80ED' },
  confirmed: { bg: '#E8F8EF', text: '#27AE60', dot: '#27AE60' },
  in_progress: { bg: '#FEF9E8', text: '#D4A012', dot: '#F2C94C' },
  completed: { bg: '#F3F4F6', text: '#6B7280', dot: '#9CA3AF' },
  cancelled: { bg: '#FDEEEE', text: '#EB5757', dot: '#EB5757' },
  stable: { bg: '#E8F8EF', text: '#27AE60', dot: '#27AE60' },
  improving: { bg: '#EBF3FE', text: '#2F80ED', dot: '#2F80ED' },
  critical: { bg: '#FDEEEE', text: '#EB5757', dot: '#EB5757' },
  attention: { bg: '#FEF9E8', text: '#D4A012', dot: '#F2C94C' },
} as const;

export type StatusColorKey = keyof typeof statusColors;

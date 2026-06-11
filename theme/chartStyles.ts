import { brand } from './colors';

export const chartPalette = {
  primary: brand.primary,
  secondary: brand.secondary,
  success: brand.success,
  warning: brand.warning,
  danger: brand.danger,
  grid: brand.border,
  axis: brand.textMuted,
  label: brand.textSecondary,
  background: brand.card,
  gradient: [brand.primary, brand.secondary] as const,
  bar: brand.primary,
  barSecondary: brand.secondary,
  line: brand.primary,
  area: `${brand.primary}25`,
} as const;

export const chartDefaults = {
  barRadius: 8,
  lineWidth: 2.5,
  dotRadius: 4,
  gridOpacity: 0.4,
  animationDuration: 600,
  padding: { left: 16, right: 16, top: 24, bottom: 8 },
} as const;

export type ChartPalette = typeof chartPalette;

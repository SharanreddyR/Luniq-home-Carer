import { lightColors, darkColors, statusColors } from './colors';
import { typography, fontSize, fontFamily, accessibility } from './typography';
import { spacing, borderRadius, shadows } from './spacing';
import { chartPalette, chartDefaults } from './chartStyles';

export const designTokens = {
  colors: {
    light: lightColors,
    dark: darkColors,
    status: statusColors,
  },
  typography,
  fontSize,
  fontFamily,
  accessibility,
  spacing,
  borderRadius,
  shadows,
  charts: {
    palette: chartPalette,
    defaults: chartDefaults,
  },
  animation: {
    fast: 150,
    normal: 300,
    slow: 500,
  },
  layout: {
    screenPadding: spacing[4],
    cardPadding: spacing[5],
    tabBarHeight: 64,
    headerHeight: 56,
    minTouchTarget: accessibility.minTouchTarget,
    maxContentWidth: 480,
  },
} as const;

export type DesignTokens = typeof designTokens;

import { Dimensions, Platform } from 'react-native';

const { width, height } = Dimensions.get('window');

export const SCREEN_WIDTH = width;
export const SCREEN_HEIGHT = height;

export const isSmallDevice = width < 375;
export const isMediumDevice = width >= 375 && width < 414;
export const isLargeDevice = width >= 414;
export const isTablet = width >= 768;

export function wp(percentage: number): number {
  return (SCREEN_WIDTH * percentage) / 100;
}

export function hp(percentage: number): number {
  return (SCREEN_HEIGHT * percentage) / 100;
}

export function getResponsiveValue<T>(values: {
  small?: T;
  medium?: T;
  large?: T;
  default: T;
}): T {
  if (isSmallDevice && values.small !== undefined) return values.small;
  if (isMediumDevice && values.medium !== undefined) return values.medium;
  if (isLargeDevice && values.large !== undefined) return values.large;
  return values.default;
}

export const platformSelect = <T>(options: { ios: T; android: T; default?: T }): T => {
  if (Platform.OS === 'ios') return options.ios;
  if (Platform.OS === 'android') return options.android;
  return options.default ?? options.ios;
};

import { useWindowDimensions } from 'react-native';

import {
  getResponsiveValue,
  isSmallDevice,
  isTablet,
  wp,
  hp,
} from '@/utils/responsive';

export function useResponsive() {
  const { width, height } = useWindowDimensions();

  return {
    width,
    height,
    isSmallDevice: width < 375,
    isTablet: width >= 768,
    wp: (pct: number) => (width * pct) / 100,
    hp: (pct: number) => (height * pct) / 100,
    columns: width >= 768 ? 3 : width >= 414 ? 2 : 2,
    cardWidth: width >= 768 ? (width - 64) / 3 : (width - 48) / 2,
    getValue: getResponsiveValue,
  };
}

export { isSmallDevice, isTablet, wp, hp, getResponsiveValue };

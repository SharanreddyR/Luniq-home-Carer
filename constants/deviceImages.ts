import type { ImageSourcePropType } from 'react-native';

export const DEVICE_IMAGES: Record<string, ImageSourcePropType> = {
  'eq-001': require('@/assets/images/devices/bp-monitor.png'),
  'eq-002': require('@/assets/images/devices/glucometer.png'),
  'eq-003': require('@/assets/images/devices/oxygen-concentrator.png'),
  'eq-004': require('@/assets/images/devices/nebulizer.png'),
  'eq-005': require('@/assets/images/devices/digital-thermometer.png'),
  'eq-006': require('@/assets/images/devices/wheelchair.png'),
  'eq-007': require('@/assets/images/devices/pulse-oximeter.png'),
  'eq-008': require('@/assets/images/devices/portable-ecg.png'),
  'eq-009': require('@/assets/images/devices/patient-monitor.png'),
  'eq-010': require('@/assets/images/devices/cpap-machine.png'),
};

export function getDeviceImage(productId: string): ImageSourcePropType | null {
  return DEVICE_IMAGES[productId] ?? null;
}

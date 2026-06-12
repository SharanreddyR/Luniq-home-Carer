import type { ImageSourcePropType } from 'react-native';

/** Lazy per-action requires — avoids eager loading entire image map at module init */
export function getQuickActionImage(actionId: string): ImageSourcePropType {
  switch (actionId) {
    case 'qa-001':
      return require('@/assets/images/quick-actions/nurse.jpg');
    case 'qa-002':
      return require('@/assets/images/quick-actions/doctor.jpg');
    case 'qa-003':
      return require('@/assets/images/quick-actions/video.jpg');
    case 'qa-004':
      return require('@/assets/images/quick-actions/lab.jpg');
    case 'qa-005':
      return require('@/assets/images/quick-actions/rent-equipment.jpg');
    case 'qa-006':
      return require('@/assets/images/quick-actions/buy-equipment.jpg');
    case 'qa-007':
      return require('@/assets/images/quick-actions/medicine.jpg');
    case 'qa-008':
      return require('@/assets/images/quick-actions/physio.jpg');
    case 'qa-009':
      return require('@/assets/images/quick-actions/records.jpg');
    case 'qa-010':
      return require('@/assets/images/quick-actions/wearables.jpg');
    case 'qa-011':
      return require('@/assets/images/quick-actions/ai.jpg');
    case 'qa-012':
      return require('@/assets/images/quick-actions/emergency.jpg');
    default:
      return require('@/assets/images/quick-actions/nurse.jpg');
  }
}

import type { ImageSourcePropType } from 'react-native';

/** Bundled premium quick-action card images — always available offline */
export const QUICK_ACTION_IMAGES: Record<string, ImageSourcePropType> = {
  'qa-001': require('@/assets/images/quick-actions/nurse.jpg'),
  'qa-002': require('@/assets/images/quick-actions/doctor.jpg'),
  'qa-003': require('@/assets/images/quick-actions/video.jpg'),
  'qa-004': require('@/assets/images/quick-actions/lab.jpg'),
  'qa-005': require('@/assets/images/quick-actions/rent-equipment.jpg'),
  'qa-006': require('@/assets/images/quick-actions/buy-equipment.jpg'),
  'qa-007': require('@/assets/images/quick-actions/medicine.jpg'),
  'qa-008': require('@/assets/images/quick-actions/physio.jpg'),
  'qa-009': require('@/assets/images/quick-actions/records.jpg'),
  'qa-010': require('@/assets/images/quick-actions/wearables.jpg'),
  'qa-011': require('@/assets/images/quick-actions/ai.jpg'),
  'qa-012': require('@/assets/images/quick-actions/emergency.jpg'),
};

export function getQuickActionImage(actionId: string): ImageSourcePropType {
  return QUICK_ACTION_IMAGES[actionId] ?? QUICK_ACTION_IMAGES['qa-001'];
}

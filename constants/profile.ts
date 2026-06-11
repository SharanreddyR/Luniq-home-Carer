import type { ImageSourcePropType } from 'react-native';

export const PROFILE_AVATAR = require('@/assets/images/profile-avatar.png');

export function getUserAvatarSource(avatar?: string): ImageSourcePropType {
  if (avatar?.startsWith('http')) {
    return { uri: avatar };
  }
  return PROFILE_AVATAR;
}

import { View, Image, type ImageSourcePropType } from 'react-native';

import { Text } from './Text';
import { getInitials } from '@/utils/format';
import { useTheme } from '@/hooks/useTheme';

interface AvatarProps {
  uri?: string;
  source?: ImageSourcePropType;
  firstName?: string;
  lastName?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showBadge?: boolean;
}

const sizeMap = {
  sm: 32,
  md: 44,
  lg: 56,
  xl: 80,
};

export function Avatar({
  uri,
  source,
  firstName = '',
  lastName = '',
  size = 'md',
  showBadge = false,
}: AvatarProps) {
  const { colors } = useTheme();
  const dimension = sizeMap[size];
  const imageSource = source ?? (uri ? { uri } : null);

  return (
    <View className="relative">
      {imageSource ? (
        <Image
          source={imageSource}
          style={{
            width: dimension,
            height: dimension,
            borderRadius: dimension / 2,
          }}
        />
      ) : (
        <View
          style={{
            width: dimension,
            height: dimension,
            borderRadius: dimension / 2,
            backgroundColor: colors.primaryLight,
          }}
          className="items-center justify-center"
        >
          <Text
            variant={size === 'sm' ? 'caption' : 'body'}
            style={{ color: colors.primary, fontWeight: '600' }}
          >
            {getInitials(firstName, lastName)}
          </Text>
        </View>
      )}
      {showBadge && (
        <View
          className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2"
          style={{
            backgroundColor: colors.success,
            borderColor: colors.surface,
          }}
        />
      )}
    </View>
  );
}

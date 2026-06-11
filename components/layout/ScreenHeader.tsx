import { View, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from '@/components/ui';
import { APP_COLORS } from '@/constants/appColors';
import { BackButton } from './BackButton';

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  rightAction?: React.ReactNode;
  showBack?: boolean;
  style?: ViewStyle;
  className?: string;
}

export function ScreenHeader({
  title,
  subtitle,
  onBack,
  rightAction,
  showBack = true,
  style,
  className = '',
}: ScreenHeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        marginHorizontal: -16,
        marginTop: insets.top > 0 ? -8 : 0,
        paddingTop: 8,
        paddingBottom: 12,
        paddingHorizontal: 16,
        backgroundColor: APP_COLORS.headerBg,
        borderBottomWidth: 1,
        borderBottomColor: APP_COLORS.headerBorder,
        ...style,
      }}
    >
      <View className={`flex-row items-center ${className}`}>
        {showBack && onBack ? (
          <BackButton onPress={onBack} />
        ) : (
          <View className="h-10 w-10" />
        )}

        <View className="mx-3 flex-1">
          <Text
            variant="h4"
            style={{ color: APP_COLORS.text }}
            numberOfLines={1}
          >
            {title}
          </Text>
          {subtitle && (
            <Text
              variant="caption"
              numberOfLines={1}
              style={{ color: APP_COLORS.textMuted }}
            >
              {subtitle}
            </Text>
          )}
        </View>

        {rightAction ?? <View className="h-10 w-10" />}
      </View>
    </View>
  );
}

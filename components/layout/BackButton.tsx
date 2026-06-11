import { Pressable, ViewStyle } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { useTheme } from '@/hooks/useTheme';

interface BackButtonProps {
  onPress: () => void;
  color?: string;
  backgroundColor?: string;
  style?: ViewStyle;
  accessibilityLabel?: string;
}

export function BackButton({
  onPress,
  color,
  backgroundColor,
  style,
  accessibilityLabel = 'Go back',
}: BackButtonProps) {
  const { colors } = useTheme();
  const iconColor = color ?? colors.text;
  const bg = backgroundColor ?? colors.surface;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      hitSlop={8}
      className="h-10 w-10 items-center justify-center rounded-full active:opacity-70"
      style={[{ backgroundColor: bg }, style]}
    >
      <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
        <Path
          d="M19 12H5M12 19l-7-7 7-7"
          stroke={iconColor}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    </Pressable>
  );
}

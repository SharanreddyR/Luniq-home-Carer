import { Pressable, ViewStyle } from 'react-native';

import { Text } from './Text';
import { useTheme } from '@/hooks/useTheme';

interface FilterChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  color?: string;
  style?: ViewStyle;
}

export function FilterChip({
  label,
  selected = false,
  onPress,
  color,
  style,
}: FilterChipProps) {
  const { colors } = useTheme();
  const accent = color ?? colors.primary;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={label}
      className="active:opacity-80"
      style={[
        {
          paddingHorizontal: 14,
          paddingVertical: 8,
          borderRadius: 20,
          backgroundColor: selected ? accent : colors.surface,
          borderWidth: selected ? 0 : 1,
          borderColor: colors.border,
        },
        style,
      ]}
    >
      <Text
        variant="caption"
        style={{
          color: selected ? '#FFFFFF' : colors.textSecondary,
          fontWeight: '600',
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}

import { View, Pressable } from 'react-native';

import { Text } from './Text';
import { useTheme } from '@/hooks/useTheme';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export function SectionHeader({
  title,
  subtitle,
  actionLabel,
  onAction,
  className = '',
}: SectionHeaderProps) {
  const { colors } = useTheme();

  return (
    <View className={`mb-4 flex-row items-end justify-between ${className}`}>
      <View className="flex-1">
        <Text variant="h4">{title}</Text>
        {subtitle && (
          <Text variant="bodySmall" color="muted" className="mt-1">
            {subtitle}
          </Text>
        )}
      </View>
      {actionLabel && onAction && (
        <Pressable
          onPress={onAction}
          className="rounded-lg px-2 py-1 active:opacity-70"
          hitSlop={8}
        >
          <Text variant="label" style={{ color: colors.primary }}>
            {actionLabel}
          </Text>
        </Pressable>
      )}
    </View>
  );
}

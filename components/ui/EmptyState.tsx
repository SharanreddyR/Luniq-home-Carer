import { View } from 'react-native';

import { Text } from './Text';
import { Button } from './Button';
import { useTheme } from '@/hooks/useTheme';

type EmptyVariant = 'default' | 'search' | 'calendar' | 'health';

interface EmptyStateProps {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  variant?: EmptyVariant;
  icon?: React.ReactNode;
}

const variantIcons: Record<EmptyVariant, string> = {
  default: '🏠',
  search: '🔍',
  calendar: '📅',
  health: '💚',
};

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  variant = 'default',
  icon,
}: EmptyStateProps) {
  const { colors } = useTheme();

  return (
    <View
      className="items-center justify-center px-8 py-14"
      accessibilityRole="text"
      accessibilityLabel={`${title}. ${description ?? ''}`}
    >
      <View
        className="mb-5 h-20 w-20 items-center justify-center rounded-3xl"
        style={{ backgroundColor: colors.primaryLight }}
      >
        {icon ?? (
          <Text style={{ fontSize: 36 }}>{variantIcons[variant]}</Text>
        )}
      </View>

      <Text variant="h3" className="text-center">
        {title}
      </Text>

      {description && (
        <Text
          variant="body"
          color="muted"
          className="mt-3 text-center"
          style={{ maxWidth: 280 }}
        >
          {description}
        </Text>
      )}

      {actionLabel && onAction && (
        <View className="mt-8 w-full max-w-[240px]">
          <Button title={actionLabel} onPress={onAction} fullWidth />
        </View>
      )}
    </View>
  );
}

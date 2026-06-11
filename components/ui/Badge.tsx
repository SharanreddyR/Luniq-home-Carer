import { View } from 'react-native';

import { Text } from './Text';
import { useTheme } from '@/hooks/useTheme';
import { statusColors, StatusColorKey } from '@/theme/colors';

type BadgeVariant =
  | 'default'
  | 'primary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'outline';

type BadgeSize = 'sm' | 'md';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
  className?: string;
}

const variantColors: Record<
  BadgeVariant,
  { bg: string; text: string; border?: string }
> = {
  default: { bg: '#F3F4F6', text: '#6B7280' },
  primary: { bg: '#EBF3FE', text: '#2F80ED' },
  success: { bg: '#E8F8EF', text: '#27AE60' },
  warning: { bg: '#FEF9E8', text: '#D4A012' },
  danger: { bg: '#FDEEEE', text: '#EB5757' },
  info: { bg: '#E8F7FD', text: '#2BB8E8' },
  outline: { bg: 'transparent', text: '#6B7280', border: '#E5E7EB' },
};

export function Badge({
  label,
  variant = 'default',
  size = 'md',
  dot = false,
  className = '',
}: BadgeProps) {
  const { isDark } = useTheme();
  const colors = variantColors[variant];

  const sizeClasses = size === 'sm' ? 'px-2.5 py-0.5' : 'px-3.5 py-1';

  return (
    <View
      className={`flex-row items-center self-start rounded-chip ${sizeClasses} ${className}`}
      style={{
        backgroundColor: isDark ? `${colors.text}18` : colors.bg,
        borderWidth: variant === 'outline' ? 1 : 0,
        borderColor: colors.border,
      }}
    >
      {dot && (
        <View
          className="mr-1.5 h-2 w-2 rounded-full"
          style={{ backgroundColor: colors.text }}
        />
      )}
      <Text
        variant="caption"
        style={{ color: colors.text, fontWeight: '600' }}
      >
        {label}
      </Text>
    </View>
  );
}

/** Healthcare-specific status badge using semantic status colors */
interface StatusBadgeProps {
  status: StatusColorKey;
  label?: string;
  size?: BadgeSize;
}

const statusLabels: Partial<Record<StatusColorKey, string>> = {
  scheduled: 'Scheduled',
  confirmed: 'Confirmed',
  in_progress: 'In Progress',
  completed: 'Completed',
  cancelled: 'Cancelled',
  stable: 'Stable',
  improving: 'Improving',
  critical: 'Critical',
  attention: 'Needs Attention',
};

export function StatusBadge({ status, label, size = 'md' }: StatusBadgeProps) {
  const { isDark } = useTheme();
  const colors = statusColors[status];
  const displayLabel = label ?? statusLabels[status] ?? status;
  const sizeClasses = size === 'sm' ? 'px-2.5 py-0.5' : 'px-3.5 py-1';

  return (
    <View
      className={`flex-row items-center self-start rounded-chip ${sizeClasses}`}
      style={{
        backgroundColor: isDark ? `${colors.text}18` : colors.bg,
      }}
    >
      <View
        className="mr-1.5 h-2 w-2 rounded-full"
        style={{ backgroundColor: colors.dot }}
      />
      <Text
        variant="caption"
        style={{ color: colors.text, fontWeight: '600' }}
      >
        {displayLabel}
      </Text>
    </View>
  );
}

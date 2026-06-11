import { View } from 'react-native';

import { Card } from './Card';
import { Text } from './Text';
import { useTheme } from '@/hooks/useTheme';

interface StatCardProps {
  label: string;
  value: string | number;
  unit?: string;
  trend?: 'up' | 'down' | 'stable';
  changePercent?: number;
  icon?: React.ReactNode;
  className?: string;
}

export function StatCard({
  label,
  value,
  unit,
  trend,
  changePercent,
  icon,
  className = '',
}: StatCardProps) {
  const { colors } = useTheme();

  const trendColor =
    trend === 'up'
      ? colors.success
      : trend === 'down'
        ? colors.error
        : colors.textMuted;

  const trendIcon = trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→';

  return (
    <Card variant="elevated" className={`min-w-[140px] flex-1 ${className}`}>
      <View className="flex-row items-start justify-between">
        <View className="flex-1">
          <Text variant="label" color="muted">
            {label}
          </Text>
          <View className="mt-1.5 flex-row items-baseline">
            <Text variant="h2">{value}</Text>
            {unit && (
              <Text variant="caption" color="muted" className="ml-1">
                {unit}
              </Text>
            )}
          </View>
          {changePercent !== undefined && trend && (
            <Text variant="caption" style={{ color: trendColor, marginTop: 6 }}>
              {trendIcon} {Math.abs(changePercent)}%
            </Text>
          )}
        </View>
        {icon && (
          <View
            className="h-11 w-11 items-center justify-center rounded-xl"
            style={{ backgroundColor: colors.primaryLight }}
          >
            {icon}
          </View>
        )}
      </View>
    </Card>
  );
}

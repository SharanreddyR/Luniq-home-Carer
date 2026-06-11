import { View, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { Text } from './Text';
import { useTheme } from '@/hooks/useTheme';

type WidgetVariant = 'default' | 'primary' | 'success' | 'warning';

interface DashboardWidgetProps {
  label: string;
  value: string | number;
  unit?: string;
  subtitle?: string;
  trend?: 'up' | 'down' | 'stable';
  changePercent?: number;
  icon?: React.ReactNode;
  variant?: WidgetVariant;
  onPress?: () => void;
  className?: string;
}

const variantGradients: Record<WidgetVariant, [string, string]> = {
  default: ['#FFFFFF', '#FFFFFF'],
  primary: ['#2F80ED', '#56CCF2'],
  success: ['#27AE60', '#6FCF97'],
  warning: ['#F2C94C', '#F9E79F'],
};

export function DashboardWidget({
  label,
  value,
  unit,
  subtitle,
  trend,
  changePercent,
  icon,
  variant = 'default',
  onPress,
  className = '',
}: DashboardWidgetProps) {
  const { colors, tokens } = useTheme();
  const isColored = variant !== 'default';
  const gradient = variantGradients[variant];

  const trendColor = isColored
    ? 'rgba(255,255,255,0.85)'
    : trend === 'up'
      ? colors.success
      : trend === 'down'
        ? colors.error
        : colors.textMuted;

  const trendIcon = trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→';

  const content = (
    <View
      className={`overflow-hidden rounded-card ${className}`}
      style={[
        !isColored
          ? {
              backgroundColor: colors.card,
              borderWidth: 1,
              borderColor: colors.border,
            }
          : undefined,
        !isColored ? tokens.shadows.md : tokens.shadows.lg,
      ]}
    >
      {isColored ? (
        <LinearGradient
          colors={gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ padding: 20 }}
        >
          <WidgetContent
            label={label}
            value={value}
            unit={unit}
            subtitle={subtitle}
            trend={trend}
            changePercent={changePercent}
            icon={icon}
            textColor="#FFFFFF"
            mutedColor="rgba(255,255,255,0.75)"
            trendColor={trendColor}
            trendIcon={trendIcon}
          />
        </LinearGradient>
      ) : (
        <View className="p-5">
          <WidgetContent
            label={label}
            value={value}
            unit={unit}
            subtitle={subtitle}
            trend={trend}
            changePercent={changePercent}
            icon={icon}
            textColor={colors.text}
            mutedColor={colors.textMuted}
            trendColor={trendColor}
            trendIcon={trendIcon}
            iconBg={colors.primaryLight}
          />
        </View>
      )}
    </View>
  );

  if (onPress) {
    return (
      <Pressable onPress={onPress} className="active:opacity-95">
        {content}
      </Pressable>
    );
  }

  return content;
}

function WidgetContent({
  label,
  value,
  unit,
  subtitle,
  trend,
  changePercent,
  icon,
  textColor,
  mutedColor,
  trendColor,
  trendIcon,
  iconBg,
}: {
  label: string;
  value: string | number;
  unit?: string;
  subtitle?: string;
  trend?: 'up' | 'down' | 'stable';
  changePercent?: number;
  icon?: React.ReactNode;
  textColor: string;
  mutedColor: string;
  trendColor: string;
  trendIcon: string;
  iconBg?: string;
}) {
  return (
    <View className="flex-row items-start justify-between">
      <View className="flex-1">
        <Text variant="label" style={{ color: mutedColor }}>
          {label}
        </Text>
        <View className="mt-1 flex-row items-baseline">
          <Text variant="h2" style={{ color: textColor }}>
            {value}
          </Text>
          {unit && (
            <Text variant="bodySmall" style={{ color: mutedColor, marginLeft: 4 }}>
              {unit}
            </Text>
          )}
        </View>
        {changePercent !== undefined && trend && (
          <Text variant="caption" style={{ color: trendColor, marginTop: 6 }}>
            {trendIcon} {Math.abs(changePercent)}% from last week
          </Text>
        )}
        {subtitle && (
          <Text variant="caption" style={{ color: mutedColor, marginTop: 4 }}>
            {subtitle}
          </Text>
        )}
      </View>
      {icon && (
        <View
          className="h-11 w-11 items-center justify-center rounded-xl"
          style={{ backgroundColor: iconBg ?? 'rgba(255,255,255,0.2)' }}
        >
          {icon}
        </View>
      )}
    </View>
  );
}

/** Compact horizontal metric row for dashboards */
interface MetricRowProps {
  metrics: {
    label: string;
    value: string | number;
    unit?: string;
  }[];
}

export function MetricRow({ metrics }: MetricRowProps) {
  const { colors } = useTheme();

  return (
    <View
      className="flex-row rounded-card p-4"
      style={{
        backgroundColor: colors.card,
        borderWidth: 1,
        borderColor: colors.border,
      }}
    >
      {metrics.map((metric, index) => (
        <View
          key={metric.label}
          className="flex-1 items-center"
          style={
            index > 0
              ? { borderLeftWidth: 1, borderLeftColor: colors.border }
              : undefined
          }
        >
          <Text variant="caption" color="muted">
            {metric.label}
          </Text>
          <Text variant="h4" className="mt-1">
            {metric.value}
            {metric.unit && (
              <Text variant="caption" color="muted">
                {' '}
                {metric.unit}
              </Text>
            )}
          </Text>
        </View>
      ))}
    </View>
  );
}

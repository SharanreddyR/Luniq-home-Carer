import { View } from 'react-native';
import Svg, { Path, Circle, Rect } from 'react-native-svg';

import { Text } from '@/components/ui';
import { ECGVitalCard } from '@/components/vitals/ECGVitalCard';
import { APP_COLORS } from '@/constants/appColors';
import { useTheme } from '@/hooks/useTheme';
import type { VitalSign } from '@/types/dashboard';

const trendConfig = {
  up: { label: 'Rising', color: '#D97706', arrow: '↑' },
  down: { label: 'Improving', color: APP_COLORS.accent, arrow: '↓' },
  stable: { label: 'Stable', color: APP_COLORS.accent, arrow: '→' },
} as const;

function VitalIcon({ type, color }: { type: string; color: string }) {
  const size = 20;
  switch (type) {
    case 'heart':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            fill={color}
          />
        </Svg>
      );
    case 'bp':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Rect x={4} y={4} width={16} height={16} rx={3} stroke={color} strokeWidth={1.8} />
          <Path d="M8 12h8M12 8v8" stroke={color} strokeWidth={1.8} />
        </Svg>
      );
    case 'oxygen':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Circle cx={12} cy={12} r={9} stroke={color} strokeWidth={1.8} />
          <Path d="M8 12h8" stroke={color} strokeWidth={1.8} />
        </Svg>
      );
    case 'ecg':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path
            d="M2 12H6L8 6L12 18L16 8L18 12H22"
            stroke={color}
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      );
    default:
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path
            d="M14 14.76V3.5a2.5 2.5 0 00-5 0v11.26a4.5 4.5 0 105 0z"
            stroke={color}
            strokeWidth={1.8}
          />
        </Svg>
      );
  }
}

const statusColors = {
  normal: APP_COLORS.accent,
  elevated: '#D97706',
  low: '#DC2626',
};

interface HealthSummaryCardProps {
  vitals: VitalSign[];
}

export function HealthSummaryCard({ vitals }: HealthSummaryCardProps) {
  const { tokens } = useTheme();
  const standardVitals = vitals.filter((v) => v.icon !== 'ecg');
  const ecgVitals = vitals.filter((v) => v.icon === 'ecg');
  const allNormal = vitals.every((v) => v.status === 'normal');
  const syncedAt = new Date().toLocaleTimeString('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
  });

  return (
    <View
      style={{
        borderRadius: 20,
        padding: 20,
        backgroundColor: APP_COLORS.screenBg,
        borderWidth: 1,
        borderColor: APP_COLORS.headerBorder,
        overflow: 'hidden',
        ...tokens.shadows.md,
      }}
    >
      <View
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          backgroundColor: APP_COLORS.accent,
          opacity: 0.35,
        }}
      />

      <View className="mb-4 flex-row items-start justify-between">
        <View className="flex-1">
          <Text variant="overline" style={{ color: APP_COLORS.accent, fontWeight: '700' }}>
            HEALTH SUMMARY
          </Text>
          <Text
            variant="h4"
            style={{ color: APP_COLORS.vitalText, marginTop: 4, fontWeight: '800' }}
          >
            Today's Vitals
          </Text>
          <Text variant="caption" style={{ color: APP_COLORS.textMuted, marginTop: 4 }}>
            Synced {syncedAt} · Apple Watch & Omron
          </Text>
        </View>
        <View
          className="rounded-xl px-3 py-1.5"
          style={{ backgroundColor: APP_COLORS.accentLight }}
        >
          <Text
            variant="caption"
            style={{ color: APP_COLORS.accentDark, fontWeight: '800' }}
          >
            {allNormal ? 'All Normal ✓' : 'Review Needed'}
          </Text>
        </View>
      </View>

      <View className="flex-row flex-wrap gap-3">
        {standardVitals.map((vital) => {
          const trend = vital.trend ? trendConfig[vital.trend] : trendConfig.stable;

          return (
            <View
              key={vital.id}
              className="min-w-[46%] flex-1 rounded-xl p-3.5"
              style={{
                backgroundColor: APP_COLORS.cardBg,
                borderWidth: 1,
                borderColor: APP_COLORS.border,
              }}
            >
              <View className="mb-2 flex-row items-center gap-2">
                <View
                  className="h-8 w-8 items-center justify-center rounded-lg"
                  style={{ backgroundColor: APP_COLORS.chipBg }}
                >
                  <VitalIcon type={vital.icon} color={APP_COLORS.accent} />
                </View>
                <Text
                  variant="caption"
                  style={{ color: APP_COLORS.vitalLabel, fontWeight: '600' }}
                >
                  {vital.label}
                </Text>
              </View>

              <View className="flex-row items-baseline">
                <Text
                  variant="h3"
                  style={{ color: APP_COLORS.vitalText, fontWeight: '900', fontSize: 28 }}
                >
                  {vital.value}
                </Text>
                <Text
                  variant="caption"
                  style={{
                    color: APP_COLORS.vitalLabel,
                    marginLeft: 4,
                    fontWeight: '700',
                  }}
                >
                  {vital.unit}
                </Text>
              </View>

              <View className="mt-2 flex-row items-center justify-between">
                <View className="flex-row items-center gap-1">
                  <View
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: statusColors[vital.status] }}
                  />
                  <Text
                    variant="caption"
                    style={{
                      color: statusColors[vital.status],
                      fontWeight: '700',
                      textTransform: 'capitalize',
                    }}
                  >
                    {vital.status === 'normal' ? 'Normal' : vital.status}
                  </Text>
                </View>
                {vital.trend && (
                  <Text
                    variant="caption"
                    style={{ color: trend.color, fontWeight: '700' }}
                  >
                    {trend.arrow} {trend.label}
                  </Text>
                )}
              </View>
            </View>
          );
        })}
      </View>

      {ecgVitals.length > 0 && <View className="mt-3" />}

      {ecgVitals.map((vital) => (
        <ECGVitalCard
          key={vital.id}
          label={vital.label}
          value={vital.value}
          unit={vital.unit}
          status={vital.status}
          color={APP_COLORS.accent}
          backgroundColor={APP_COLORS.accentLight}
          cardBackgroundColor={APP_COLORS.cardBg}
          borderColor={APP_COLORS.border}
          live
        />
      ))}
    </View>
  );
}

import { View } from 'react-native';
import Svg, { Path, Circle, Rect } from 'react-native-svg';

import { Text, Card } from '@/components/ui';
import { ECGVitalCard } from '@/components/vitals/ECGVitalCard';
import { VITAL_COLORS } from '@/constants/familyMonitoring';

type VitalType = 'heartRate' | 'bloodPressure' | 'oxygen' | 'temperature' | 'ecg';

interface VitalLiveCardProps {
  type: VitalType;
  value: string;
  unit: string;
  trend?: 'up' | 'down' | 'stable';
  subtitle?: string;
}

const vitalConfig: Record<
  VitalType,
  { label: string; color: string; icon: VitalType }
> = {
  heartRate: { label: 'Heart Rate', color: VITAL_COLORS.heartRate, icon: 'heartRate' },
  bloodPressure: { label: 'Blood Pressure', color: VITAL_COLORS.bloodPressure, icon: 'bloodPressure' },
  oxygen: { label: 'Oxygen', color: VITAL_COLORS.oxygen, icon: 'oxygen' },
  temperature: { label: 'Temperature', color: VITAL_COLORS.temperature, icon: 'temperature' },
  ecg: { label: 'ECG', color: VITAL_COLORS.ecg, icon: 'ecg' },
};

function VitalIcon({ type, color }: { type: VitalType; color: string }) {
  const s = 22;
  switch (type) {
    case 'heartRate':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Path
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            fill={color}
          />
        </Svg>
      );
    case 'bloodPressure':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Rect x={4} y={4} width={16} height={16} rx={3} stroke={color} strokeWidth={2} />
          <Path d="M8 12h8M12 8v8" stroke={color} strokeWidth={2} />
        </Svg>
      );
    case 'oxygen':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Circle cx={12} cy={12} r={9} stroke={color} strokeWidth={2} />
          <Path d="M8 12h8" stroke={color} strokeWidth={2} />
        </Svg>
      );
    case 'ecg':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Path
            d="M2 12H6L8 6L12 18L16 8L18 12H22"
            stroke={color}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      );
    default:
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Path
            d="M14 14.76V3.5a2.5 2.5 0 00-5 0v11.26a4.5 4.5 0 105 0z"
            stroke={color}
            strokeWidth={2}
          />
        </Svg>
      );
  }
}

export function VitalLiveCard({
  type,
  value,
  unit,
  trend = 'stable',
  subtitle,
}: VitalLiveCardProps) {
  const config = vitalConfig[type];
  const trendIcon = trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→';

  if (type === 'ecg') {
    return (
      <ECGVitalCard
        label={config.label}
        value={value}
        unit={unit}
        status="normal"
        color={config.color}
        backgroundColor={`${config.color}14`}
        cardBackgroundColor="#FFFFFF"
        borderColor={`${config.color}22`}
        live
        compact
      />
    );
  }

  return (
    <Card variant="elevated" padding="sm" className="min-w-[46%] flex-1">
      <View className="flex-row items-center gap-2">
        <View
          className="h-9 w-9 items-center justify-center rounded-full"
          style={{ backgroundColor: `${config.color}18` }}
        >
          <VitalIcon type={type} color={config.color} />
        </View>
        <Text variant="caption" color="muted">
          {config.label}
        </Text>
      </View>
      <View className="mt-3 flex-row items-baseline">
        <Text variant="h2" style={{ color: config.color, fontWeight: '700' }}>
          {value}
        </Text>
        <Text variant="caption" color="muted" className="ml-1">
          {unit}
        </Text>
      </View>
      {subtitle && (
        <Text variant="caption" color="muted" className="mt-1">
          {subtitle}
        </Text>
      )}
      <View className="mt-2 flex-row items-center">
        <View
          className="mr-1.5 h-2 w-2 rounded-full"
          style={{ backgroundColor: config.color }}
        />
        <Text variant="caption" style={{ color: config.color, fontWeight: '600' }}>
          Live {trendIcon}
        </Text>
      </View>
    </Card>
  );
}

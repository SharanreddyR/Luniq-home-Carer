import { View } from 'react-native';

import { Text } from '@/components/ui';
import { ECGWaveform } from './ECGWaveform';

interface ECGVitalCardProps {
  label?: string;
  value: string;
  unit: string;
  status: 'normal' | 'elevated' | 'low' | 'critical';
  statusLabel?: string;
  color?: string;
  backgroundColor?: string;
  cardBackgroundColor?: string;
  borderColor?: string;
  source?: string;
  live?: boolean;
  compact?: boolean;
}

const statusColors = {
  normal: '#27AE60',
  elevated: '#D97706',
  low: '#DC2626',
  critical: '#DC2626',
};

export function ECGVitalCard({
  label = 'ECG',
  value,
  unit,
  status,
  statusLabel,
  color = '#27AE60',
  backgroundColor = 'rgba(39, 174, 96, 0.06)',
  cardBackgroundColor = '#FFFFFF',
  borderColor = 'rgba(39, 174, 96, 0.12)',
  source,
  live = true,
  compact = false,
}: ECGVitalCardProps) {
  const statusColor = statusColors[status] ?? color;

  return (
    <View
      className={compact ? 'rounded-xl p-3.5' : 'rounded-2xl p-4'}
      style={{
        width: compact ? undefined : '100%',
        minWidth: compact ? '46%' : undefined,
        flex: compact ? 1 : undefined,
        backgroundColor: cardBackgroundColor,
        borderWidth: 1,
        borderColor,
      }}
    >
      <View className="mb-2 flex-row items-center justify-between">
        <Text variant="caption" style={{ color: '#64748B', fontWeight: '600' }}>
          {label}
        </Text>
        {live && (
          <View className="flex-row items-center gap-1">
            <View
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: statusColor }}
            />
            <Text variant="caption" style={{ color: statusColor, fontWeight: '700', fontSize: 10 }}>
              Live
            </Text>
          </View>
        )}
      </View>

      <ECGWaveform
        color={color}
        height={compact ? 40 : 56}
        backgroundColor={backgroundColor}
        cycleDuration={1200}
      />

      <View className={`${compact ? 'mt-2' : 'mt-3'} flex-row items-baseline justify-between`}>
        <View className="flex-row items-baseline">
          <Text
            variant={compact ? 'label' : 'h3'}
            style={{ color: '#0F172A', fontWeight: '800', fontSize: compact ? 18 : 22 }}
          >
            {value}
          </Text>
          <Text
            variant="caption"
            style={{ color: '#64748B', marginLeft: 4, fontWeight: '600' }}
          >
            {unit}
          </Text>
        </View>
        <Text variant="caption" style={{ color: statusColor, fontWeight: '700' }}>
          {statusLabel ?? (status === 'normal' ? 'Normal' : status)}
        </Text>
      </View>

      {source && (
        <Text
          variant="caption"
          color="muted"
          numberOfLines={1}
          className="mt-1.5"
          style={{ fontSize: 10 }}
        >
          via {source}
        </Text>
      )}
    </View>
  );
}

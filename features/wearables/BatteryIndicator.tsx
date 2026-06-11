import { View } from 'react-native';

import { Text } from '@/components/ui';
import { IOT_COLORS } from '@/constants/wearables';

interface BatteryIndicatorProps {
  level: number;
  size?: 'sm' | 'md';
  showLabel?: boolean;
}

function getBatteryColor(level: number): string {
  if (level <= 15) return IOT_COLORS.batteryCritical;
  if (level <= 30) return IOT_COLORS.batteryLow;
  return IOT_COLORS.battery;
}

export function BatteryIndicator({
  level,
  size = 'md',
  showLabel = true,
}: BatteryIndicatorProps) {
  const color = getBatteryColor(level);
  const barHeight = size === 'sm' ? 6 : 8;
  const barWidth = size === 'sm' ? 40 : 56;

  return (
    <View className="flex-row items-center gap-2">
      <View
        style={{
          width: barWidth,
          height: barHeight,
          backgroundColor: IOT_COLORS.border,
          borderRadius: barHeight / 2,
          overflow: 'hidden',
        }}
      >
        <View
          style={{
            width: `${Math.max(level, 4)}%`,
            height: '100%',
            backgroundColor: color,
            borderRadius: barHeight / 2,
          }}
        />
      </View>
      {showLabel && (
        <Text
          variant="caption"
          style={{ color, fontWeight: '700', fontSize: size === 'sm' ? 11 : 12 }}
        >
          {level}%
        </Text>
      )}
    </View>
  );
}

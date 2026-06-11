import { View } from 'react-native';

import { Text } from '@/components/ui';
import { IOT_COLORS, SIGNAL_BARS, SIGNAL_LABELS } from '@/constants/wearables';
import type { SignalStrength } from '@/types/wearables';

interface SignalStrengthBarProps {
  strength: SignalStrength;
  showLabel?: boolean;
  size?: 'sm' | 'md';
}

export function SignalStrengthBar({
  strength,
  showLabel = true,
  size = 'md',
}: SignalStrengthBarProps) {
  const activeBars = SIGNAL_BARS[strength];
  const barWidth = size === 'sm' ? 4 : 5;
  const heights = size === 'sm' ? [4, 7, 10, 13] : [5, 9, 13, 17];

  return (
    <View className="flex-row items-center gap-2">
      <View className="flex-row items-end gap-0.5" style={{ height: heights[3] }}>
        {heights.map((h, i) => (
          <View
            key={i}
            style={{
              width: barWidth,
              height: h,
              borderRadius: 1,
              backgroundColor:
                i < activeBars ? IOT_COLORS.signal : IOT_COLORS.border,
            }}
          />
        ))}
      </View>
      {showLabel && (
        <Text variant="caption" color="muted" style={{ fontSize: size === 'sm' ? 10 : 11 }}>
          {SIGNAL_LABELS[strength]}
        </Text>
      )}
    </View>
  );
}

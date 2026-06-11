import { View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { Text } from '@/components/ui';
import { VITAL_COLORS } from '@/constants/familyMonitoring';

interface HealthScoreRingProps {
  score: number;
  size?: number;
  label?: string;
}

export function HealthScoreRing({
  score,
  size = 160,
  label = 'Health Score',
}: HealthScoreRingProps) {
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;
  const center = size / 2;

  return (
    <View className="items-center">
      <View style={{ width: size, height: size }}>
        <Svg width={size} height={size}>
          <Circle
            cx={center}
            cy={center}
            r={radius}
            stroke="#E5E5EA"
            strokeWidth={strokeWidth}
            fill="none"
          />
          <Circle
            cx={center}
            cy={center}
            r={radius}
            stroke={VITAL_COLORS.healthScore}
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={`${progress} ${circumference}`}
            strokeLinecap="round"
            rotation="-90"
            origin={`${center}, ${center}`}
          />
        </Svg>
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text
            variant="display"
            style={{ fontSize: 42, fontWeight: '700', color: VITAL_COLORS.healthScore }}
          >
            {score}
          </Text>
          <Text variant="caption" color="muted">
            / 100
          </Text>
        </View>
      </View>
      <Text variant="h4" className="mt-3">
        {label}
      </Text>
      <Text variant="caption" color="muted">
        {score >= 80 ? 'Excellent' : score >= 60 ? 'Good' : 'Needs attention'}
      </Text>
    </View>
  );
}

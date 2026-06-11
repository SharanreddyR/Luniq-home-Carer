import { View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { Text, Card } from '@/components/ui';
import { VITAL_COLORS } from '@/constants/familyMonitoring';

interface MiniRingProps {
  value: number;
  color: string;
  label: string;
  size?: number;
}

function MiniRing({ value, color, label, size = 72 }: MiniRingProps) {
  const strokeWidth = 6;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (value / 100) * circumference;
  const center = size / 2;

  return (
    <View className="flex-1 items-center">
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
            stroke={color}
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
          <Text variant="h4" style={{ color, fontWeight: '700' }}>
            {value}%
          </Text>
        </View>
      </View>
      <Text variant="caption" color="muted" className="mt-2 text-center">
        {label}
      </Text>
    </View>
  );
}

interface AdherenceRingsProps {
  medicationAdherence: number;
  nurseAttendance: number;
}

export function AdherenceRings({
  medicationAdherence,
  nurseAttendance,
}: AdherenceRingsProps) {
  return (
    <Card variant="elevated">
      <Text variant="h4" className="mb-4">
        Care Adherence
      </Text>
      <View className="flex-row justify-around">
        <MiniRing
          value={medicationAdherence}
          color={VITAL_COLORS.medication}
          label="Medication"
        />
        <MiniRing
          value={nurseAttendance}
          color={VITAL_COLORS.nurse}
          label="Nurse Attendance"
        />
      </View>
    </Card>
  );
}

import { View } from 'react-native';
import { CartesianChart, Line, Bar } from 'victory-native';

import { Text, Card } from '@/components/ui';
import { VITAL_COLORS } from '@/constants/familyMonitoring';
import type { PatientProfile } from '@/types/familyMonitoring';

interface FamilyHealthChartsProps {
  patient: PatientProfile;
}

export function FamilyHealthCharts({ patient }: FamilyHealthChartsProps) {
  const hrData = patient.weeklyHeartRate.map((d, i) => ({
    x: i,
    y: d.value,
    label: d.day,
  }));

  const bpData = patient.weeklyBP.map((d, i) => ({
    x: i,
    y: d.systolic,
    label: d.day,
  }));

  return (
    <View className="gap-4">
      <Card variant="elevated">
        <Text variant="h4" className="mb-1">
          Heart Rate
        </Text>
        <Text variant="caption" color="muted" className="mb-4">
          7-day trend · bpm
        </Text>
        <View style={{ height: 160 }}>
          <CartesianChart
            data={hrData}
            xKey="x"
            yKeys={['y']}
            domainPadding={{ left: 16, right: 16, top: 16 }}
            axisOptions={{
              tickCount: { x: 7, y: 4 },
              labelColor: '#8E8E93',
              lineColor: '#E5E5EA',
            }}
          >
            {({ points, chartBounds }) => (
              <Line
                points={points.y}
                color={VITAL_COLORS.heartRate}
                strokeWidth={2.5}
                curveType="natural"
              />
            )}
          </CartesianChart>
        </View>
        <View className="mt-2 flex-row justify-between px-1">
          {patient.weeklyHeartRate.map((d) => (
            <Text key={d.day} variant="caption" color="muted">
              {d.day}
            </Text>
          ))}
        </View>
      </Card>

      <Card variant="elevated">
        <Text variant="h4" className="mb-1">
          Blood Pressure
        </Text>
        <Text variant="caption" color="muted" className="mb-4">
          7-day systolic · mmHg
        </Text>
        <View style={{ height: 160 }}>
          <CartesianChart
            data={bpData}
            xKey="x"
            yKeys={['y']}
            domainPadding={{ left: 16, right: 16, top: 16 }}
            axisOptions={{
              tickCount: { x: 7, y: 4 },
              labelColor: '#8E8E93',
              lineColor: '#E5E5EA',
            }}
          >
            {({ points, chartBounds }) => (
              <Bar
                points={points.y}
                chartBounds={chartBounds}
                color={VITAL_COLORS.bloodPressure}
                roundedCorners={{ topLeft: 4, topRight: 4 }}
              />
            )}
          </CartesianChart>
        </View>
        <View className="mt-2 flex-row justify-between px-1">
          {patient.weeklyBP.map((d) => (
            <Text key={d.day} variant="caption" color="muted">
              {d.day}
            </Text>
          ))}
        </View>
      </Card>
    </View>
  );
}

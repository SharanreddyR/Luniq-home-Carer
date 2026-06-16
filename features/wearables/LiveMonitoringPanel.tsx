import { View } from 'react-native';

import { Text } from '@/components/ui';
import { ECGVitalCard } from '@/components/vitals/ECGVitalCard';
import { IOT_COLORS } from '@/constants/wearables';
import type { LiveVital } from '@/types/wearables';

const statusColors = {
  normal: IOT_COLORS.connected,
  elevated: IOT_COLORS.warning,
  low: IOT_COLORS.primary,
  critical: IOT_COLORS.danger,
};

function formatUpdated(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const secs = Math.floor(diff / 1000);
  if (secs < 60) return 'Live';
  return `${Math.floor(secs / 60)}m ago`;
}

interface LiveMonitoringPanelProps {
  vitals: LiveVital[];
}

export function LiveMonitoringPanel({ vitals }: LiveMonitoringPanelProps) {
  const standardVitals = vitals.filter((v) => v.icon !== 'ecg');
  const ecgVitals = vitals.filter((v) => v.icon === 'ecg');

  return (
    <View>
      <View className="mb-3 flex-row items-center justify-between">
        <Text variant="h4">Live Monitoring</Text>
        <View className="flex-row items-center">
          <View
            className="mr-1.5 h-2 w-2 rounded-full"
            style={{ backgroundColor: IOT_COLORS.connected }}
          />
          <Text variant="caption" style={{ color: IOT_COLORS.connected, fontWeight: '600' }}>
            Streaming
          </Text>
        </View>
      </View>

      <View className="flex-row flex-wrap gap-3">
        {standardVitals.map((vital) => {
          const color = statusColors[vital.status];
          return (
            <View
              key={vital.id}
              className="rounded-2xl p-4"
              style={{
                backgroundColor: IOT_COLORS.surface,
                borderWidth: 1,
                borderColor: IOT_COLORS.border,
                width: '47%',
                flexGrow: 1,
              }}
            >
              <View className="flex-row items-center justify-between">
                <Text style={{ fontSize: 20 }}>{vital.icon}</Text>
                <View className="flex-row items-center">
                  <View
                    className="mr-1 h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                  <Text variant="caption" style={{ color, fontWeight: '700', fontSize: 10 }}>
                    {formatUpdated(vital.updatedAt)}
                  </Text>
                </View>
              </View>
              <Text variant="caption" color="muted" className="mt-2">
                {vital.label}
              </Text>
              <View className="mt-1 flex-row items-baseline">
                <Text variant="h3" style={{ color, fontWeight: '700' }}>
                  {vital.value}
                </Text>
                <Text variant="caption" color="muted" className="ml-1">
                  {vital.unit}
                </Text>
              </View>
              <Text variant="caption" color="muted" numberOfLines={1} className="mt-1.5" style={{ fontSize: 10 }}>
                via {vital.source}
              </Text>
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
          color={IOT_COLORS.connected}
          backgroundColor={IOT_COLORS.connectedLight}
          cardBackgroundColor={IOT_COLORS.surface}
          borderColor={IOT_COLORS.border}
          source={vital.source}
          live
        />
      ))}
    </View>
  );
}

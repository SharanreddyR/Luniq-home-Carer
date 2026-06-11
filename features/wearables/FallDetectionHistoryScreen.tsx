import { View } from 'react-native';

import { Screen, Text, SectionHeader, EmptyState } from '@/components/ui';
import { ScreenHeader } from '@/components/layout';
import { QueryBoundary } from '@/components/providers/QueryBoundary';
import { IOT_COLORS } from '@/constants/wearables';
import { useFallHistory, useWearableDashboard } from '@/hooks/useWearables';
import { useTypedRouter } from '@/hooks/useTypedRouter';
import { useQueryScreen } from '@/hooks/useQueryScreen';
import { FallAlertCard } from './FallAlertCard';

export function FallDetectionHistoryScreen() {
  const router = useTypedRouter();
  const { data: falls, isLoading, isError, refetch } = useFallHistory();
  const { data: dashboard } = useWearableDashboard();
  const query = useQueryScreen({ isLoading, isError, refetch });

  const responded = falls?.filter((f) => f.status === 'responded').length ?? 0;
  const falseAlarms = falls?.filter((f) => f.status === 'false_alarm').length ?? 0;

  return (
    <Screen style={{ backgroundColor: IOT_COLORS.background }}>
      <ScreenHeader
        title="Fall Detection"
        subtitle="Event history & responses"
        onBack={() => router.back()}
      />

      <QueryBoundary
        isLoading={query.showLoading}
        isError={query.showError}
        onRetry={query.onRetry}
        loadingMessage="Loading fall history..."
      >
        {falls && (
          <>
            <View className="mb-6 flex-row gap-3">
              {[
                { label: 'Total Events', value: String(falls.length), color: IOT_COLORS.primary },
                { label: 'Responded', value: String(responded), color: IOT_COLORS.connected },
                { label: 'False Alarms', value: String(falseAlarms), color: IOT_COLORS.textMuted },
              ].map((stat) => (
                <View
                  key={stat.label}
                  className="flex-1 items-center rounded-xl py-3"
                  style={{ backgroundColor: IOT_COLORS.surface, borderWidth: 1, borderColor: IOT_COLORS.border }}
                >
                  <Text variant="h3" style={{ color: stat.color, fontWeight: '700' }}>{stat.value}</Text>
                  <Text variant="caption" color="muted" style={{ fontSize: 10 }}>{stat.label}</Text>
                </View>
              ))}
            </View>

            {dashboard?.fallDetectionEnabled && (
              <View
                className="mb-6 flex-row items-center rounded-xl p-3"
                style={{ backgroundColor: IOT_COLORS.connectedLight }}
              >
                <Text style={{ fontSize: 18, marginRight: 8 }}>✅</Text>
                <Text variant="caption" style={{ color: IOT_COLORS.connected, fontWeight: '600', flex: 1 }}>
                  Fall detection is active on {dashboard.devices.filter((d) => d.type === 'fall_detector' || d.features.includes('Fall Detection')).length} devices
                </Text>
              </View>
            )}

            <SectionHeader title="All Events" subtitle={`${falls.length} recorded`} />

            {falls.length === 0 ? (
              <EmptyState
                variant="health"
                title="No fall events"
                description="Fall detection is monitoring. No events recorded."
              />
            ) : (
              falls.map((event) => <FallAlertCard key={event.id} event={event} />)
            )}
          </>
        )}
      </QueryBoundary>
    </Screen>
  );
}

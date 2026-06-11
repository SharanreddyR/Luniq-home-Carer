import { useState } from 'react';
import { View, ScrollView } from 'react-native';

import { Screen, EmptyState, FilterChip } from '@/components/ui';
import { ScreenHeader } from '@/components/layout';
import { QueryBoundary } from '@/components/providers/QueryBoundary';
import { IOT_COLORS } from '@/constants/wearables';
import { useWearableAlerts } from '@/hooks/useWearables';
import { useTypedRouter } from '@/hooks/useTypedRouter';
import { useQueryScreen } from '@/hooks/useQueryScreen';
import type { WearableAlert } from '@/types/wearables';
import { EmergencyNotificationItem } from './EmergencyNotificationItem';

type FilterType = 'all' | WearableAlert['type'];

const filterOptions: { id: FilterType; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'fall', label: 'Falls' },
  { id: 'emergency', label: 'Emergency' },
  { id: 'vital', label: 'Vitals' },
  { id: 'battery', label: 'Battery' },
  { id: 'disconnect', label: 'Offline' },
];

export function AlertCenterScreen() {
  const router = useTypedRouter();
  const { data: alerts, isLoading, isError, refetch } = useWearableAlerts();
  const [filter, setFilter] = useState<FilterType>('all');
  const query = useQueryScreen({ isLoading, isError, refetch });

  const filtered = alerts?.filter((a) => filter === 'all' || a.type === filter) ?? [];
  const unread = alerts?.filter((a) => !a.isRead).length ?? 0;

  return (
    <Screen style={{ backgroundColor: IOT_COLORS.background }}>
      <ScreenHeader
        title="Alert Center"
        subtitle={unread > 0 ? `${unread} unread notifications` : 'All notifications read'}
        onBack={() => router.back()}
      />

      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-5">
        <View className="flex-row gap-2 pr-4">
          {filterOptions.map((opt) => (
            <FilterChip
              key={opt.id}
              label={opt.label}
              selected={filter === opt.id}
              onPress={() => setFilter(opt.id)}
              color={IOT_COLORS.primary}
            />
          ))}
        </View>
      </ScrollView>

      <QueryBoundary
        isLoading={query.showLoading}
        isError={query.showError}
        onRetry={query.onRetry}
        isEmpty={!query.showLoading && filtered.length === 0}
        emptyTitle="No alerts"
        emptyDescription="No notifications match this filter"
        loadingMessage="Loading alerts..."
      >
        {filtered.map((alert) => (
          <EmergencyNotificationItem key={alert.id} alert={alert} />
        ))}
      </QueryBoundary>
    </Screen>
  );
}

import { View } from 'react-native';

import { StatCard } from '@/components/ui';
import type { HealthMetric } from '@/types/analytics';

interface AnalyticsOverviewProps {
  metrics: HealthMetric[];
}

export function AnalyticsOverview({ metrics }: AnalyticsOverviewProps) {
  return (
    <View className="flex-row flex-wrap gap-3">
      {metrics.map((metric) => (
        <StatCard
          key={metric.id}
          label={metric.label}
          value={metric.value}
          unit={metric.unit}
          trend={metric.trend}
          changePercent={metric.changePercent}
        />
      ))}
    </View>
  );
}

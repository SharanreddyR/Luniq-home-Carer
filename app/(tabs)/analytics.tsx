import { View } from 'react-native';

import { Screen, Card, Text, DashboardSkeleton } from '@/components/ui';
import { Header } from '@/components/layout/Header';
import { AnalyticsOverview } from '@/features/analytics/AnalyticsOverview';
import { ActivityChart, HealthChart } from '@/components/charts';
import { useAnalytics } from '@/hooks/useAnalytics';
import { useTheme } from '@/hooks/useTheme';

export default function AnalyticsScreen() {
  const { data: analytics, isLoading } = useAnalytics();
  const { colors } = useTheme();

  if (isLoading || !analytics) {
    return (
      <Screen>
        <Header title="Health Insights" subtitle="Track your wellness journey" />
        <DashboardSkeleton />
      </Screen>
    );
  }

  return (
    <Screen>
      <Header
        title="Health Insights"
        subtitle="Track your wellness journey"
      />

      <View className="mb-6">
        <AnalyticsOverview metrics={analytics.healthMetrics} />
      </View>

      <Card className="mb-6">
        <ActivityChart data={analytics.weeklyActivity} />
      </Card>

      <Card className="mb-6">
        <HealthChart data={analytics.monthlyCareHours} />
      </Card>

      <Card>
        <Text variant="h4" className="mb-4">
          Service Distribution
        </Text>
        {analytics.serviceDistribution.map((item) => (
          <View key={String(item.x)} className="mb-3">
            <View className="mb-1 flex-row justify-between">
              <Text variant="bodySmall">{String(item.x)}</Text>
              <Text variant="bodySmall" color="muted">
                {item.y}%
              </Text>
            </View>
            <View
              className="h-2 rounded-full"
              style={{ backgroundColor: colors.border }}
            >
              <View
                className="h-2 rounded-full"
                style={{
                  backgroundColor: colors.primary,
                  width: `${item.y}%`,
                }}
              />
            </View>
          </View>
        ))}
      </Card>
    </Screen>
  );
}

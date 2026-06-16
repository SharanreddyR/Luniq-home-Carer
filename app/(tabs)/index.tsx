import { useState } from 'react';
import { View } from 'react-native';
import { useTypedRouter } from '@/hooks/useTypedRouter';

import { Screen, SectionHeader, DashboardSkeleton, Text } from '@/components/ui';
import { APP_COLORS } from '@/constants/appColors';
import { AnimatedSection } from '@/components/animations/AnimatedSection';
import { WelcomeHeader } from '@/features/home/WelcomeHeader';
import { HealthSummaryCard } from '@/features/home/HealthSummaryCard';
import { QuickActionGrid } from '@/features/home/QuickActionGrid';
import { UpcomingCareSchedule } from '@/features/home/UpcomingCareSchedule';
import { HealthActivityTimeline } from '@/features/home/HealthActivityTimeline';
import { WearableStatusCard } from '@/features/home/WearableStatusCard';
import { FamilyMonitoringWidget } from '@/features/home/FamilyMonitoringWidget';
import { AIHealthAssistantCard } from '@/features/home/AIHealthAssistantCard';
import { useUser } from '@/hooks/useUser';
import { useDashboard } from '@/hooks/useDashboard';
import { useInsurance } from '@/hooks/useInsurance';
import { InsuranceDetailsModal } from '@/features/insurance';
import { SOSQuickModal } from '@/features/emergency/SOSQuickModal';
import { ROUTES } from '@/constants/routes';
import { getUserAvatarSource } from '@/constants/profile';
import { getDisplayName } from '@/utils/format';

export default function HomeScreen() {
  const router = useTypedRouter();
  const [insuranceModalVisible, setInsuranceModalVisible] = useState(false);
  const [sosModalVisible, setSosModalVisible] = useState(false);
  const { data: user } = useUser();
  const { data: dashboard, isLoading, refetch, isRefetching } = useDashboard();
  const { data: insurance } = useInsurance();

  if (isLoading || !dashboard) {
    return (
      <Screen>
        <DashboardSkeleton />
      </Screen>
    );
  }

  const displayName = user
    ? getDisplayName(user.firstName, user.lastName)
    : 'Guest';

  return (
    <Screen
      onRefresh={() => refetch()}
      refreshing={isRefetching}
    >
      {/* 1. Welcome Header */}
      <AnimatedSection index={0}>
        <WelcomeHeader
          name={displayName}
          avatarSource={user ? getUserAvatarSource(user.avatar) : undefined}
          firstName={user?.firstName}
          lastName={user?.lastName}
          notificationCount={dashboard.notificationCount}
          hasInsurance={!!insurance}
          onInsurancePress={() => setInsuranceModalVisible(true)}
          onSOSPress={() => setSosModalVisible(true)}
          onProfilePress={() => router.push(ROUTES.PROFILE)}
        />
      </AnimatedSection>

      <InsuranceDetailsModal
        visible={insuranceModalVisible}
        insurance={insurance ?? null}
        onClose={() => setInsuranceModalVisible(false)}
      />

      <SOSQuickModal
        visible={sosModalVisible}
        onClose={() => setSosModalVisible(false)}
      />

      {/* 2. Health Summary Card */}
      <AnimatedSection index={1} className="mb-6 mt-5">
        <HealthSummaryCard vitals={dashboard.vitals} />
      </AnimatedSection>

      {/* 3. Quick Actions — reference-style service cards */}
      <AnimatedSection index={2} className="mb-8">
        <View className="mb-5">
          <View className="flex-row items-center justify-between">
            <View className="flex-1">
              <Text variant="h3" style={{ color: APP_COLORS.bannerText, fontWeight: '900' }}>
                Quick Actions
              </Text>
              <Text variant="bodySmall" style={{ color: APP_COLORS.textMuted, marginTop: 4 }}>
                Premium home healthcare — book in one tap
              </Text>
            </View>
            <View
              className="rounded-full px-3 py-1.5"
              style={{ backgroundColor: APP_COLORS.accentLight }}
            >
              <Text variant="caption" style={{ color: APP_COLORS.accentDark, fontWeight: '800' }}>
                {dashboard.quickActions.length} Services
              </Text>
            </View>
          </View>
        </View>
        <QuickActionGrid actions={dashboard.quickActions} />
      </AnimatedSection>

      {/* 4. Upcoming Care Schedule */}
      <AnimatedSection index={3} className="mb-8">
        <UpcomingCareSchedule />
      </AnimatedSection>

      {/* 5. Recent Health Activity Timeline */}
      <AnimatedSection index={4} className="mb-8">
        <SectionHeader
          title="Recent Activity"
          subtitle="Your health timeline"
        />
        <HealthActivityTimeline activities={dashboard.healthActivities} />
      </AnimatedSection>

      {/* 6. Connected Wearable Status */}
      <AnimatedSection index={5} className="mb-8">
        <SectionHeader
          title="Connected Devices"
          subtitle="Wearables & health IoT"
          actionLabel="Connect Device"
          onAction={() => router.push(ROUTES.WEARABLES)}
        />
        <WearableStatusCard devices={dashboard.wearables} />
      </AnimatedSection>

      {/* 7. Family Monitoring Widget */}
      <AnimatedSection index={6} className="mb-8">
        <SectionHeader
          title="Family Monitoring"
          subtitle="Stay connected with loved ones"
          actionLabel="See All"
          onAction={() => router.push(ROUTES.FAMILY_MONITORING)}
        />
        <FamilyMonitoringWidget members={dashboard.familyMembers} />
      </AnimatedSection>

      {/* 8. AI Health Assistant Card */}
      <AnimatedSection index={7} className="mb-6">
        <AIHealthAssistantCard
          insight={dashboard.aiInsight}
          onChatPress={() => router.push(ROUTES.AI_ASSISTANT)}
        />
      </AnimatedSection>
    </Screen>
  );
}

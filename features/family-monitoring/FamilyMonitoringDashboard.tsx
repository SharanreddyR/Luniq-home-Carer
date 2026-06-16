import { View, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Path } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Screen, Text, Avatar, StatusBadge, SectionHeader, LoadingState } from '@/components/ui';
import { AnimatedSection } from '@/features/home/AnimatedSection';
import { VITAL_COLORS } from '@/constants/familyMonitoring';
import { useFamilyMonitoring } from '@/hooks/useFamilyMonitoring';
import { HealthScoreRing } from './HealthScoreRing';
import { VitalLiveCard } from './VitalLiveCard';
import { AdherenceRings } from './AdherenceRings';
import { CaregiverLocationCard } from './CaregiverLocationCard';
import { AlertWidget } from './AlertWidget';
import { FamilyHealthCharts } from './FamilyHealthCharts';
import { FamilyActivityTimeline } from './FamilyActivityTimeline';

function BackIcon({ color }: { color: string }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Path
        d="M19 12H5M12 19l-7-7 7-7"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function formatLastSync(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Synced just now';
  if (mins < 60) return `Synced ${mins}m ago`;
  return `Synced ${Math.floor(mins / 60)}h ago`;
}

const statusMap = {
  stable: 'stable' as const,
  attention: 'attention' as const,
  critical: 'critical' as const,
};

export function FamilyMonitoringDashboard() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { data, isLoading, refetch, isRefetching } = useFamilyMonitoring();

  if (isLoading || !data) {
    return (
      <Screen style={{ backgroundColor: VITAL_COLORS.background }}>
        <LoadingState message="Loading family monitoring..." fullScreen />
      </Screen>
    );
  }

  const patient = data.patients[0];
  const [firstName, ...rest] = patient.name.split(' ');

  return (
    <Screen
      style={{ backgroundColor: VITAL_COLORS.background }}
      onRefresh={() => refetch()}
      refreshing={isRefetching}
    >
      {/* Header */}
      <View
        className="flex-row items-center justify-between pb-2"
        style={{ paddingTop: insets.top > 0 ? 0 : 8 }}
      >
        <Pressable
          onPress={() => router.back()}
          className="h-10 w-10 items-center justify-center rounded-full active:opacity-70"
          style={{ backgroundColor: VITAL_COLORS.card }}
        >
          <BackIcon color="#1C1C1E" />
        </Pressable>
        <View className="flex-1 items-center">
          <Text variant="h4">Family Monitoring</Text>
          <Text variant="caption" color="muted">
            {formatLastSync(data.lastSync)}
          </Text>
        </View>
        <View className="h-10 w-10" />
      </View>

      {/* Patient Profile */}
      <AnimatedSection index={0} className="mb-6 mt-4">
        <View
          className="flex-row items-center rounded-2xl p-4"
          style={{ backgroundColor: VITAL_COLORS.card }}
        >
          <Avatar
            uri={patient.avatar}
            firstName={firstName}
            lastName={rest.join(' ')}
            size="xl"
          />
          <View className="ml-4 flex-1">
            <Text variant="h3">{patient.name}</Text>
            <Text variant="bodySmall" color="muted">
              {patient.relationship} · Age {patient.age}
            </Text>
            <View className="mt-2">
              <StatusBadge status={statusMap[patient.status]} size="sm" />
            </View>
          </View>
        </View>
      </AnimatedSection>

      {/* Health Score */}
      <AnimatedSection index={1} className="mb-8">
        <View
          className="items-center rounded-2xl py-6"
          style={{ backgroundColor: VITAL_COLORS.card }}
        >
          <HealthScoreRing score={patient.metrics.healthScore} />
        </View>
      </AnimatedSection>

      {/* Live Vitals */}
      <AnimatedSection index={2} className="mb-8">
        <SectionHeader
          title="Live Vitals"
          subtitle="Real-time health readings"
        />
        <View className="flex-row flex-wrap gap-3">
          <VitalLiveCard
            type="bloodPressure"
            value={`${patient.vitals.bloodPressure.systolic}/${patient.vitals.bloodPressure.diastolic}`}
            unit={patient.vitals.bloodPressure.unit}
            trend="stable"
          />
          <VitalLiveCard
            type="heartRate"
            value={String(patient.vitals.heartRate.value)}
            unit={patient.vitals.heartRate.unit}
            trend="down"
          />
          <VitalLiveCard
            type="oxygen"
            value={String(patient.vitals.oxygen.value)}
            unit={patient.vitals.oxygen.unit}
            trend="stable"
          />
          <VitalLiveCard
            type="temperature"
            value={String(patient.vitals.temperature.value)}
            unit={patient.vitals.temperature.unit}
            trend="stable"
          />
          <VitalLiveCard
            type="ecg"
            value={patient.vitals.ecg.value}
            unit={patient.vitals.ecg.unit}
            trend="stable"
          />
        </View>
      </AnimatedSection>

      {/* Adherence */}
      <AnimatedSection index={3} className="mb-8">
        <AdherenceRings
          medicationAdherence={patient.metrics.medicationAdherence}
          nurseAttendance={patient.metrics.nurseAttendance}
        />
      </AnimatedSection>

      {/* Caregiver Location */}
      <AnimatedSection index={4} className="mb-8">
        <CaregiverLocationCard caregiver={patient.caregiver} />
      </AnimatedSection>

      {/* Alerts */}
      <AnimatedSection index={5} className="mb-8">
        <AlertWidget alerts={data.alerts} />
      </AnimatedSection>

      {/* Health Charts */}
      <AnimatedSection index={6} className="mb-8">
        <SectionHeader
          title="Health Trends"
          subtitle="7-day vitals overview"
        />
        <FamilyHealthCharts patient={patient} />
      </AnimatedSection>

      {/* Activity Timeline */}
      <AnimatedSection index={7} className="mb-6">
        <SectionHeader
          title="Recent Activities"
          subtitle={`Monitored by ${data.monitoredBy}`}
        />
        <FamilyActivityTimeline activities={patient.activities} />
      </AnimatedSection>
    </Screen>
  );
}

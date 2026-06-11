import { View, Pressable } from 'react-native';
import { useTypedRouter } from '@/hooks/useTypedRouter';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Screen, Text, SectionHeader, LoadingState } from '@/components/ui';
import { AnimatedSection } from '@/components/animations/AnimatedSection';
import { ROUTES } from '@/constants/routes';
import { IOT_COLORS } from '@/constants/wearables';
import { useWearableDashboard } from '@/hooks/useWearables';
import { useWearableStore } from '@/store/useWearableStore';
import { BLUETOOTH_DEVICE_IDS } from '@/utils/wearables';
import { ConnectedDeviceCard } from './ConnectedDeviceCard';
import { LiveMonitoringPanel } from './LiveMonitoringPanel';
import { FallAlertCard } from './FallAlertCard';
import { EmergencyNotificationItem } from './EmergencyNotificationItem';
import { BluetoothStatusBanner } from './BluetoothStatusBanner';

function BackIcon() {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Path d="M19 12H5M12 19l-7-7 7-7" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function NavButton({ label, icon, onPress }: { label: string; icon: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} className="active:opacity-80" style={{ width: '30%' }}>
      <View
        className="items-center rounded-xl py-3"
        style={{ backgroundColor: 'rgba(255,255,255,0.12)' }}
      >
        <Text style={{ fontSize: 20 }}>{icon}</Text>
        <Text variant="caption" style={{ color: 'rgba(255,255,255,0.9)', marginTop: 4, fontWeight: '600', fontSize: 10 }}>
          {label}
        </Text>
      </View>
    </Pressable>
  );
}

export function WearableDashboardScreen() {
  const router = useTypedRouter();
  const insets = useSafeAreaInsets();
  const { data, isLoading, refetch, isRefetching } = useWearableDashboard();
  const bluetoothEnabled = useWearableStore((s) => s.bluetoothEnabled);
  const setBluetoothEnabled = useWearableStore((s) => s.setBluetoothEnabled);
  const pairDeviceInStore = useWearableStore((s) => s.pairDevice);
  const pairedDeviceIds = useWearableStore((s) => s.pairedDeviceIds);

  const pairedBluetoothCount = pairedDeviceIds.filter((id) =>
    BLUETOOTH_DEVICE_IDS.includes(id as (typeof BLUETOOTH_DEVICE_IDS)[number]),
  ).length;

  if (isLoading || !data) {
    return (
      <Screen style={{ backgroundColor: IOT_COLORS.background }}>
        <LoadingState message="Connecting to devices..." fullScreen />
      </Screen>
    );
  }

  const connectedCount = data.devices.filter((d) => d.status === 'connected' || d.status === 'low_battery').length;
  const unreadAlerts = data.alerts.filter((a) => !a.isRead).length;

  return (
    <Screen
      style={{ backgroundColor: IOT_COLORS.background }}
      onRefresh={() => refetch()}
      refreshing={isRefetching}
    >
      {/* Header */}
      <LinearGradient
        colors={[...IOT_COLORS.gradient]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          marginHorizontal: -16,
          marginTop: insets.top > 0 ? -16 : -8,
          paddingTop: insets.top + 12,
          paddingBottom: 20,
          paddingHorizontal: 16,
          marginBottom: 16,
        }}
      >
        <View className="flex-row items-center">
          <Pressable
            onPress={() => router.back()}
            className="mr-3 h-10 w-10 items-center justify-center rounded-full active:opacity-70"
            style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}
          >
            <BackIcon />
          </Pressable>
          <View className="flex-1">
            <Text variant="h4" style={{ color: '#FFFFFF' }}>Device Hub</Text>
            <Text variant="caption" style={{ color: 'rgba(255,255,255,0.7)' }}>
              {data.patientName} · {connectedCount} devices active
            </Text>
          </View>
          {unreadAlerts > 0 && (
            <View
              className="rounded-full px-2.5 py-1"
              style={{ backgroundColor: IOT_COLORS.danger }}
            >
              <Text variant="caption" style={{ color: '#FFF', fontWeight: '700' }}>
                {unreadAlerts}
              </Text>
            </View>
          )}
        </View>

        <View className="mt-4 flex-row justify-between gap-2">
          <NavButton label="Pair Device" icon="➕" onPress={() => router.push(ROUTES.WEARABLES_PAIRING)} />
          <NavButton label="Fall History" icon="📋" onPress={() => router.push(ROUTES.WEARABLES_FALL_HISTORY)} />
          <NavButton label="Alerts" icon="🔔" onPress={() => router.push(ROUTES.WEARABLES_ALERTS)} />
        </View>
      </LinearGradient>

      <AnimatedSection index={0} className="mb-4">
        <BluetoothStatusBanner
          enabled={bluetoothEnabled}
          onToggle={setBluetoothEnabled}
          pairedCount={pairedBluetoothCount}
        />
      </AnimatedSection>

      {/* Fall Detection Status */}
      <AnimatedSection index={1} className="mb-6">
        <View
          className="flex-row items-center rounded-2xl p-4"
          style={{
            backgroundColor: data.fallDetectionEnabled ? IOT_COLORS.connectedLight : IOT_COLORS.warningLight,
            borderWidth: 1,
            borderColor: data.fallDetectionEnabled ? `${IOT_COLORS.connected}40` : `${IOT_COLORS.warning}40`,
          }}
        >
          <Text style={{ fontSize: 28, marginRight: 12 }}>🛡️</Text>
          <View className="flex-1">
            <Text variant="label" style={{ color: data.fallDetectionEnabled ? IOT_COLORS.connected : IOT_COLORS.warning }}>
              Fall Detection {data.fallDetectionEnabled ? 'Active' : 'Disabled'}
            </Text>
            <Text variant="caption" color="muted">
              {data.emergencyContactsNotified} emergency contacts on standby
            </Text>
          </View>
          <View className="h-3 w-3 rounded-full" style={{ backgroundColor: IOT_COLORS.connected }} />
        </View>
      </AnimatedSection>

      {/* Live Monitoring */}
      <AnimatedSection index={2} className="mb-8">
        <LiveMonitoringPanel vitals={data.liveVitals} />
      </AnimatedSection>

      {/* Connected Devices */}
      <AnimatedSection index={3} className="mb-8">
        <SectionHeader
          title="Connected Devices"
          subtitle={`${connectedCount} of ${data.devices.length} online`}
          actionLabel="Pair New"
          onAction={() => router.push(ROUTES.WEARABLES_PAIRING)}
        />
        {data.devices.map((device) => (
          <ConnectedDeviceCard
            key={device.id}
            device={device}
            onReconnect={(deviceId) => {
              if (!bluetoothEnabled) {
                setBluetoothEnabled(true);
              }
              pairDeviceInStore(deviceId);
            }}
          />
        ))}
      </AnimatedSection>

      {/* Recent Falls */}
      <AnimatedSection index={4} className="mb-8">
        <SectionHeader
          title="Recent Fall Events"
          subtitle="Fall detection history"
          actionLabel="See All"
          onAction={() => router.push(ROUTES.WEARABLES_FALL_HISTORY)}
        />
        {data.recentFalls.slice(0, 2).map((event) => (
          <FallAlertCard key={event.id} event={event} />
        ))}
      </AnimatedSection>

      {/* Alerts Preview */}
      <AnimatedSection index={5} className="mb-6">
        <SectionHeader
          title="Alert Center"
          subtitle={unreadAlerts > 0 ? `${unreadAlerts} unread` : 'All caught up'}
          actionLabel="See All"
          onAction={() => router.push(ROUTES.WEARABLES_ALERTS)}
        />
        {data.alerts.slice(0, 3).map((alert) => (
          <EmergencyNotificationItem key={alert.id} alert={alert} />
        ))}
      </AnimatedSection>
    </Screen>
  );
}

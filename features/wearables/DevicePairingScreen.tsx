import { useState } from 'react';
import { View, Alert } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';

import { Screen, Text, SectionHeader, EmptyState } from '@/components/ui';
import { ScreenHeader } from '@/components/layout';
import { QueryBoundary } from '@/components/providers/QueryBoundary';
import { IOT_COLORS } from '@/constants/wearables';
import { usePairableDevices, usePairDevice } from '@/hooks/useWearables';
import { useTypedRouter } from '@/hooks/useTypedRouter';
import { useQueryScreen } from '@/hooks/useQueryScreen';
import { useWearableStore } from '@/store/useWearableStore';
import { BLUETOOTH_DEVICE_IDS } from '@/utils/wearables';
import { DevicePairingCard } from './DevicePairingCard';
import { BluetoothStatusBanner } from './BluetoothStatusBanner';

function ScanningAnimation() {
  return (
    <View className="items-center py-8" accessibilityLabel="Scanning for nearby devices">
      <View
        className="mb-4 h-24 w-24 items-center justify-center rounded-full"
        style={{ backgroundColor: IOT_COLORS.primaryLight, borderWidth: 2, borderColor: IOT_COLORS.primary }}
      >
        <Svg width={40} height={40} viewBox="0 0 24 24" fill="none">
          <Circle cx={12} cy={12} r={3} stroke={IOT_COLORS.primary} strokeWidth={2} />
          <Path d="M12 2v2M12 20v2M2 12h2M20 12h2" stroke={IOT_COLORS.primary} strokeWidth={2} strokeLinecap="round" />
        </Svg>
      </View>
      <Text variant="label" style={{ color: IOT_COLORS.primary }}>
        Scanning for nearby devices...
      </Text>
      <Text variant="caption" color="muted" className="mt-1">
        Make sure Bluetooth is enabled
      </Text>
    </View>
  );
}

export function DevicePairingScreen() {
  const router = useTypedRouter();
  const { data: devices, isLoading, isError, refetch } = usePairableDevices();
  const pairDevice = usePairDevice();
  const bluetoothEnabled = useWearableStore((s) => s.bluetoothEnabled);
  const setBluetoothEnabled = useWearableStore((s) => s.setBluetoothEnabled);
  const pairedDeviceIds = useWearableStore((s) => s.pairedDeviceIds);
  const [pairingId, setPairingId] = useState<string | null>(null);
  const query = useQueryScreen({ isLoading, isError, refetch });

  const bluetoothDevices = devices?.filter((d) => d.pairingMethod === 'bluetooth') ?? [];
  const otherDevices = devices?.filter((d) => d.pairingMethod !== 'bluetooth') ?? [];
  const pairedBluetoothCount = pairedDeviceIds.filter((id) =>
    BLUETOOTH_DEVICE_IDS.includes(id as (typeof BLUETOOTH_DEVICE_IDS)[number]),
  ).length;

  const handlePair = async (deviceId: string) => {
    const device = devices?.find((d) => d.id === deviceId);

    if (device?.pairingMethod === 'bluetooth' && !bluetoothEnabled) {
      Alert.alert('Bluetooth Required', 'Please turn on Bluetooth to pair this device.');
      return;
    }

    setPairingId(deviceId);

    try {
      await pairDevice.mutateAsync(deviceId);
      Alert.alert(
        'Device Paired',
        `${device?.name ?? 'Device'} has been successfully paired${
          device?.pairingMethod === 'bluetooth' ? ' via Bluetooth' : ''
        } and connected to your health hub.`,
        [{ text: 'OK', onPress: () => router.back() }],
      );
    } catch {
      Alert.alert('Pairing Failed', 'Could not connect to the device. Please try again.');
    } finally {
      setPairingId(null);
    }
  };

  return (
    <Screen style={{ backgroundColor: IOT_COLORS.background }}>
      <ScreenHeader
        title="Pair Device"
        subtitle="Connect a new health device"
        onBack={() => router.back()}
      />

      <QueryBoundary
        isLoading={query.showLoading}
        isError={query.showError}
        onRetry={query.onRetry}
        loadingMessage="Searching for devices..."
      >
        {devices && (
          <>
            <BluetoothStatusBanner
              enabled={bluetoothEnabled}
              onToggle={setBluetoothEnabled}
              pairedCount={pairedBluetoothCount}
            />

            {bluetoothEnabled && <ScanningAnimation />}

            <SectionHeader
              title="Bluetooth Devices"
              subtitle={
                bluetoothEnabled
                  ? `${bluetoothDevices.length} available to pair`
                  : 'Turn on Bluetooth to scan'
              }
            />

            {!bluetoothEnabled ? (
              <EmptyState
                variant="search"
                title="Bluetooth is off"
                description="Enable Bluetooth to discover and pair nearby health devices."
                actionLabel="Turn On Bluetooth"
                onAction={() => setBluetoothEnabled(true)}
              />
            ) : bluetoothDevices.length === 0 ? (
              <EmptyState
                variant="search"
                title="All Bluetooth devices paired"
                description="Every nearby Bluetooth device is already connected to your hub."
                actionLabel="Scan Again"
                onAction={() => refetch()}
              />
            ) : (
              bluetoothDevices.map((device) => (
                <DevicePairingCard
                  key={device.id}
                  device={device}
                  onPair={handlePair}
                  isPairing={pairingId === device.id}
                />
              ))
            )}

            {otherDevices.length > 0 && (
              <>
                <SectionHeader title="Other Connection Types" className="mt-6" />
                {otherDevices.map((device) => (
                  <DevicePairingCard
                    key={device.id}
                    device={device}
                    onPair={handlePair}
                    isPairing={pairingId === device.id}
                  />
                ))}
              </>
            )}
          </>
        )}
      </QueryBoundary>
    </Screen>
  );
}

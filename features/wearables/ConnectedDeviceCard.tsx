import { View, Pressable } from 'react-native';

import { Text, Button } from '@/components/ui';
import { IOT_COLORS } from '@/constants/wearables';
import { useWearableStore } from '@/store/useWearableStore';
import { getBluetoothStatusLabel } from '@/utils/wearables';
import type { WearableDeviceDetail } from '@/types/wearables';
import { BatteryIndicator } from './BatteryIndicator';
import { SignalStrengthBar } from './SignalStrengthBar';
import { BluetoothIcon } from './BluetoothIcon';

const statusConfig = {
  connected: { label: 'Connected', color: IOT_COLORS.connected, dot: IOT_COLORS.connected },
  disconnected: { label: 'Offline', color: IOT_COLORS.textMuted, dot: IOT_COLORS.textMuted },
  pairing: { label: 'Pairing...', color: IOT_COLORS.primary, dot: IOT_COLORS.primary },
  low_battery: { label: 'Low Battery', color: IOT_COLORS.warning, dot: IOT_COLORS.batteryLow },
};

function formatSync(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  return `${Math.floor(mins / 60)}h ago`;
}

interface ConnectedDeviceCardProps {
  device: WearableDeviceDetail;
  onPress?: () => void;
  onReconnect?: (deviceId: string) => void;
}

export function ConnectedDeviceCard({
  device,
  onPress,
  onReconnect,
}: ConnectedDeviceCardProps) {
  const bluetoothEnabled = useWearableStore((s) => s.bluetoothEnabled);
  const isPaired = useWearableStore((s) => s.isDevicePaired(device.id));
  const status = statusConfig[device.status];
  const connectionLabel = getBluetoothStatusLabel(device, isPaired, bluetoothEnabled);
  const showReconnect =
    device.pairingMethod === 'bluetooth' &&
    (!isPaired || device.status === 'disconnected') &&
    bluetoothEnabled;

  return (
    <Pressable onPress={onPress} className="active:opacity-85">
      <View
        className="mb-3 rounded-2xl p-4"
        style={{
          backgroundColor: IOT_COLORS.surface,
          borderWidth: 1,
          borderColor: device.isPrimary ? IOT_COLORS.primary : IOT_COLORS.border,
        }}
      >
        <View className="flex-row items-start">
          <View
            className="mr-3 h-14 w-14 items-center justify-center rounded-xl"
            style={{ backgroundColor: device.bgColor }}
          >
            <Text style={{ fontSize: 28 }}>{device.icon}</Text>
          </View>
          <View className="flex-1">
            <View className="flex-row items-center justify-between">
              <Text variant="label" numberOfLines={1} style={{ flex: 1 }}>
                {device.name}
              </Text>
              {device.isPrimary && (
                <View
                  className="ml-2 rounded-full px-2 py-0.5"
                  style={{ backgroundColor: IOT_COLORS.primaryLight }}
                >
                  <Text variant="caption" style={{ color: IOT_COLORS.primary, fontWeight: '700', fontSize: 10 }}>
                    PRIMARY
                  </Text>
                </View>
              )}
            </View>
            <Text variant="caption" color="muted">
              {device.brand} · {device.type.replace('_', ' ')}
            </Text>

            <View className="mt-2 flex-row items-center gap-2">
              {device.pairingMethod === 'bluetooth' && (
                <View
                  className="flex-row items-center rounded-full px-2 py-0.5"
                  style={{ backgroundColor: IOT_COLORS.background }}
                >
                  <BluetoothIcon
                    color={
                      isPaired && device.status !== 'disconnected'
                        ? IOT_COLORS.connected
                        : IOT_COLORS.textMuted
                    }
                    size={12}
                  />
                  <Text
                    variant="caption"
                    style={{
                      marginLeft: 4,
                      fontSize: 10,
                      fontWeight: '600',
                      color:
                        isPaired && device.status !== 'disconnected'
                          ? IOT_COLORS.connected
                          : IOT_COLORS.textMuted,
                    }}
                  >
                    Bluetooth
                  </Text>
                </View>
              )}
              {device.pairingMethod === 'wifi' && (
                <View
                  className="rounded-full px-2 py-0.5"
                  style={{ backgroundColor: IOT_COLORS.background }}
                >
                  <Text variant="caption" color="muted" style={{ fontSize: 10, fontWeight: '600' }}>
                    Wi-Fi
                  </Text>
                </View>
              )}
            </View>

            <View className="mt-2 flex-row items-center gap-3">
              <View className="flex-row items-center">
                <View
                  className="mr-1.5 h-2 w-2 rounded-full"
                  style={{ backgroundColor: status.dot }}
                />
                <Text variant="caption" style={{ color: status.color, fontWeight: '600' }}>
                  {connectionLabel}
                </Text>
              </View>
              {device.status !== 'disconnected' && (
                <Text variant="caption" color="muted">
                  {formatSync(device.lastSync)}
                </Text>
              )}
            </View>
          </View>
        </View>

        {device.status !== 'disconnected' && (
          <View
            className="mt-3 flex-row items-center justify-between rounded-xl px-3 py-2.5"
            style={{ backgroundColor: IOT_COLORS.background }}
          >
            <View className="flex-row items-center gap-4">
              <BatteryIndicator level={device.battery} size="sm" />
              <SignalStrengthBar strength={device.signal} size="sm" />
            </View>
            <Text variant="caption" color="muted" style={{ fontSize: 10 }}>
              v{device.firmware}
            </Text>
          </View>
        )}

        {showReconnect && onReconnect && (
          <View className="mt-3">
            <Button
              title={isPaired ? 'Reconnect via Bluetooth' : 'Pair via Bluetooth'}
              variant="outline"
              size="sm"
              fullWidth
              onPress={() => onReconnect(device.id)}
            />
          </View>
        )}

        <View className="mt-2 flex-row flex-wrap gap-1.5">
          {device.features.slice(0, 3).map((f) => (
            <View
              key={f}
              className="rounded-full px-2 py-0.5"
              style={{ backgroundColor: device.bgColor }}
            >
              <Text variant="caption" style={{ color: device.color, fontSize: 10, fontWeight: '600' }}>
                {f}
              </Text>
            </View>
          ))}
          {device.features.length > 3 && (
            <Text variant="caption" color="muted" style={{ fontSize: 10, alignSelf: 'center' }}>
              +{device.features.length - 3}
            </Text>
          )}
        </View>
      </View>
    </Pressable>
  );
}

import { View } from 'react-native';

import { Text, Button } from '@/components/ui';
import { IOT_COLORS } from '@/constants/wearables';
import type { PairableDevice } from '@/types/wearables';
import { BluetoothIcon } from './BluetoothIcon';

const methodLabels = {
  bluetooth: 'Bluetooth',
  wifi: 'Wi-Fi',
  nfc: 'NFC',
};

interface DevicePairingCardProps {
  device: PairableDevice;
  onPair: (id: string) => void;
  isPairing?: boolean;
}

export function DevicePairingCard({ device, onPair, isPairing = false }: DevicePairingCardProps) {
  return (
    <View
      className="mb-3 rounded-2xl p-4"
      style={{
        backgroundColor: IOT_COLORS.surface,
        borderWidth: 1,
        borderColor: device.isAvailable ? IOT_COLORS.border : IOT_COLORS.border,
        opacity: device.isAvailable ? 1 : 0.5,
      }}
    >
      <View className="flex-row items-center">
        <View
          className="mr-4 h-14 w-14 items-center justify-center rounded-xl"
          style={{ backgroundColor: device.bgColor }}
        >
          <Text style={{ fontSize: 28 }}>{device.icon}</Text>
        </View>
        <View className="flex-1">
          <Text variant="label">{device.name}</Text>
          <Text variant="caption" color="muted">
            {device.brand}
          </Text>
          <View className="mt-1.5 flex-row items-center gap-2">
            <View
              className="flex-row items-center rounded-full px-2 py-0.5"
              style={{ backgroundColor: IOT_COLORS.background }}
            >
              {device.pairingMethod === 'bluetooth' && (
                <BluetoothIcon color={IOT_COLORS.primary} size={11} />
              )}
              <Text
                variant="caption"
                color="muted"
                style={{ fontSize: 10, marginLeft: device.pairingMethod === 'bluetooth' ? 4 : 0 }}
              >
                {methodLabels[device.pairingMethod]}
              </Text>
            </View>
            {!device.isAvailable && (
              <Text variant="caption" color="muted" style={{ fontSize: 10 }}>
                Coming soon
              </Text>
            )}
          </View>
        </View>
        {device.isAvailable && (
          <Button
            title={isPairing ? 'Pairing...' : device.pairingMethod === 'bluetooth' ? 'Pair BT' : 'Pair'}
            variant="outline"
            size="sm"
            loading={isPairing}
            onPress={() => onPair(device.id)}
          />
        )}
      </View>
    </View>
  );
}

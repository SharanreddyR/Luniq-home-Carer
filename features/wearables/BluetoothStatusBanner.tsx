import { View, Pressable, Switch } from 'react-native';

import { Text } from '@/components/ui';
import { IOT_COLORS } from '@/constants/wearables';
import { BluetoothIcon } from './BluetoothIcon';

interface BluetoothStatusBannerProps {
  enabled: boolean;
  onToggle: (enabled: boolean) => void;
  pairedCount: number;
}

export function BluetoothStatusBanner({
  enabled,
  onToggle,
  pairedCount,
}: BluetoothStatusBannerProps) {
  return (
    <Pressable onPress={() => onToggle(!enabled)} className="active:opacity-90">
      <View
        className="mb-4 flex-row items-center rounded-2xl p-4"
        style={{
          backgroundColor: enabled ? IOT_COLORS.connectedLight : IOT_COLORS.warningLight,
          borderWidth: 1,
          borderColor: enabled ? `${IOT_COLORS.connected}40` : `${IOT_COLORS.warning}40`,
        }}
      >
        <View
          className="mr-3 h-10 w-10 items-center justify-center rounded-xl"
          style={{ backgroundColor: enabled ? '#FFFFFF' : IOT_COLORS.surface }}
        >
          <BluetoothIcon color={enabled ? IOT_COLORS.connected : IOT_COLORS.warning} size={18} />
        </View>
        <View className="flex-1">
          <Text
            variant="label"
            style={{ color: enabled ? IOT_COLORS.connected : IOT_COLORS.warning }}
          >
            Bluetooth {enabled ? 'On' : 'Off'}
          </Text>
          <Text variant="caption" color="muted">
            {enabled
              ? `${pairedCount} device${pairedCount === 1 ? '' : 's'} paired via Bluetooth`
              : 'Turn on Bluetooth to pair and connect devices'}
          </Text>
        </View>
        <Switch
          value={enabled}
          onValueChange={onToggle}
          trackColor={{ false: IOT_COLORS.border, true: `${IOT_COLORS.connected}80` }}
          thumbColor={enabled ? IOT_COLORS.connected : '#FFFFFF'}
        />
      </View>
    </Pressable>
  );
}

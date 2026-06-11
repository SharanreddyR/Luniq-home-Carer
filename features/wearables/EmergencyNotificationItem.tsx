import { View, Pressable } from 'react-native';

import { Text } from '@/components/ui';
import { IOT_COLORS } from '@/constants/wearables';
import type { WearableAlert } from '@/types/wearables';

const severityConfig = {
  info: { bg: IOT_COLORS.primaryLight, text: IOT_COLORS.primary, dot: IOT_COLORS.primary },
  warning: { bg: IOT_COLORS.warningLight, text: '#B45309', dot: IOT_COLORS.warning },
  critical: { bg: IOT_COLORS.dangerLight, text: IOT_COLORS.danger, dot: IOT_COLORS.danger },
  emergency: { bg: '#FECACA', text: IOT_COLORS.emergency, dot: IOT_COLORS.emergency },
};

const typeIcons: Record<WearableAlert['type'], string> = {
  fall: '⚠️',
  battery: '🔋',
  disconnect: '📡',
  vital: '❤️',
  emergency: '🚨',
  system: '⚙️',
};

function formatTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const hrs = Math.floor(diff / 3600000);
  if (hrs < 1) return 'Just now';
  if (hrs < 24) return `${hrs}h ago`;
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

interface EmergencyNotificationItemProps {
  alert: WearableAlert;
  onPress?: () => void;
}

export function EmergencyNotificationItem({ alert, onPress }: EmergencyNotificationItemProps) {
  const colors = severityConfig[alert.severity];

  return (
    <Pressable onPress={onPress} className="active:opacity-85">
      <View
        className="mb-2 flex-row rounded-xl p-3.5"
        style={{
          backgroundColor: colors.bg,
          opacity: alert.isRead ? 0.75 : 1,
          borderWidth: alert.isRead ? 0 : 1,
          borderColor: `${colors.dot}40`,
        }}
      >
        <Text style={{ fontSize: 20, marginRight: 12, marginTop: 2 }}>
          {typeIcons[alert.type]}
        </Text>
        <View className="flex-1">
          <View className="flex-row items-center justify-between">
            <Text variant="label" style={{ color: colors.text, fontWeight: '600', flex: 1 }}>
              {alert.title}
            </Text>
            <Text variant="caption" color="muted">
              {formatTime(alert.timestamp)}
            </Text>
          </View>
          <Text variant="bodySmall" color="muted" className="mt-1" style={{ lineHeight: 20 }}>
            {alert.message}
          </Text>
          {alert.deviceName && (
            <Text variant="caption" color="muted" className="mt-1.5">
              Device: {alert.deviceName}
            </Text>
          )}
          {alert.actionLabel && (
            <Text variant="caption" style={{ color: colors.text, fontWeight: '700', marginTop: 6 }}>
              {alert.actionLabel} →
            </Text>
          )}
        </View>
        {!alert.isRead && (
          <View
            className="ml-2 mt-1 h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: colors.dot }}
          />
        )}
      </View>
    </Pressable>
  );
}

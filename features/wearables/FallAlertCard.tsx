import { View, Pressable } from 'react-native';

import { Text } from '@/components/ui';
import { IOT_COLORS } from '@/constants/wearables';
import { formatLongDate } from '@/utils/date';
import type { FallEvent } from '@/types/wearables';

const statusConfig = {
  detected: { label: 'Detected', color: IOT_COLORS.danger },
  false_alarm: { label: 'False Alarm', color: IOT_COLORS.textMuted },
  responded: { label: 'Responded', color: IOT_COLORS.connected },
  escalated: { label: 'Escalated', color: IOT_COLORS.emergency },
};

const severityBg = {
  info: IOT_COLORS.primaryLight,
  warning: IOT_COLORS.warningLight,
  critical: IOT_COLORS.dangerLight,
  emergency: '#FECACA',
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

interface FallAlertCardProps {
  event: FallEvent;
  onPress?: () => void;
}

export function FallAlertCard({ event, onPress }: FallAlertCardProps) {
  const status = statusConfig[event.status];

  return (
    <Pressable onPress={onPress} className="active:opacity-85">
      <View
        className="mb-3 rounded-2xl p-4"
        style={{
          backgroundColor: severityBg[event.severity],
          borderWidth: 1,
          borderColor: `${status.color}30`,
        }}
      >
        <View className="flex-row items-start justify-between">
          <View className="flex-row items-center">
            <Text style={{ fontSize: 22, marginRight: 8 }}>⚠️</Text>
            <View>
              <Text variant="label">{event.deviceName}</Text>
              <Text variant="caption" color="muted">
                {formatLongDate(event.timestamp)}
              </Text>
            </View>
          </View>
          <View
            className="rounded-full px-2.5 py-0.5"
            style={{ backgroundColor: `${status.color}20` }}
          >
            <Text variant="caption" style={{ color: status.color, fontWeight: '700' }}>
              {status.label}
            </Text>
          </View>
        </View>

        <Text variant="bodySmall" color="muted" className="mt-3" style={{ lineHeight: 20 }}>
          {event.description}
        </Text>

        <View className="mt-3 flex-row flex-wrap gap-3">
          <Text variant="caption" color="muted">
            📍 {event.location}
          </Text>
          {event.responseTime && (
            <Text variant="caption" style={{ color: IOT_COLORS.connected, fontWeight: '600' }}>
              ⏱ {event.responseTime}
            </Text>
          )}
          {event.respondedBy && (
            <Text variant="caption" color="muted">
              👤 {event.respondedBy}
            </Text>
          )}
        </View>
      </View>
    </Pressable>
  );
}

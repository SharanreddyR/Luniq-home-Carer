import { View, Pressable } from 'react-native';

import { Text, Card } from '@/components/ui';
import type { FamilyAlert } from '@/types/familyMonitoring';

const severityColors = {
  info: { bg: '#E8F4FD', text: '#2F80ED', dot: '#2F80ED' },
  warning: { bg: '#FFF8E8', text: '#D4A012', dot: '#F2C94C' },
  critical: { bg: '#FDEEEE', text: '#EB5757', dot: '#EB5757' },
};

function formatTime(iso: string): string {
  const date = new Date(iso);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const hrs = Math.floor(diff / 3600000);
  if (hrs < 1) return 'Just now';
  if (hrs < 24) return `${hrs}h ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

interface AlertWidgetProps {
  alerts: FamilyAlert[];
  onAlertPress?: (id: string) => void;
}

export function AlertWidget({ alerts, onAlertPress }: AlertWidgetProps) {
  const unread = alerts.filter((a) => !a.isRead).length;

  return (
    <Card variant="elevated">
      <View className="mb-4 flex-row items-center justify-between">
        <Text variant="h4">Alerts</Text>
        {unread > 0 && (
          <View
            className="rounded-full px-2.5 py-0.5"
            style={{ backgroundColor: '#FF2D55' }}
          >
            <Text variant="caption" style={{ color: '#FFF', fontWeight: '700' }}>
              {unread} new
            </Text>
          </View>
        )}
      </View>

      <View className="gap-2">
        {alerts.map((alert) => {
          const colors = severityColors[alert.severity];
          return (
            <Pressable
              key={alert.id}
              onPress={() => onAlertPress?.(alert.id)}
              className="active:opacity-80"
            >
              <View
                className="flex-row rounded-xl p-3.5"
                style={{
                  backgroundColor: colors.bg,
                  opacity: alert.isRead ? 0.7 : 1,
                }}
              >
                <View
                  className="mr-3 mt-1 h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: colors.dot }}
                />
                <View className="flex-1">
                  <View className="flex-row items-center justify-between">
                    <Text variant="label" style={{ color: colors.text, fontWeight: '600' }}>
                      {alert.title}
                    </Text>
                    <Text variant="caption" color="muted">
                      {formatTime(alert.timestamp)}
                    </Text>
                  </View>
                  <Text variant="bodySmall" color="muted" className="mt-1">
                    {alert.message}
                  </Text>
                </View>
              </View>
            </Pressable>
          );
        })}
      </View>
    </Card>
  );
}

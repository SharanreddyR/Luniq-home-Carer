import { View, Pressable } from 'react-native';
import { useTypedRouter } from '@/hooks/useTypedRouter';

import { Card, Text, StatusBadge } from '@/components/ui';
import { ROUTES } from '@/constants/routes';
import { useTheme } from '@/hooks/useTheme';
import type { WearableDevice } from '@/types/dashboard';

function formatSyncTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

interface WearableStatusCardProps {
  devices: WearableDevice[];
}

export function WearableStatusCard({ devices }: WearableStatusCardProps) {
  const router = useTypedRouter();
  const { colors } = useTheme();
  const connectedCount = devices.filter((d) => d.connected).length;

  return (
    <Pressable onPress={() => router.push(ROUTES.WEARABLES)} className="active:opacity-90" accessibilityRole="button" accessibilityLabel="Open device hub">
    <Card variant="elevated">
      <View className="mb-4 flex-row items-center justify-between">
        <View>
          <Text variant="h4">Connected Devices</Text>
          <Text variant="caption" color="muted" className="mt-0.5">
            {connectedCount} of {devices.length} active
          </Text>
        </View>
        <StatusBadge
          status={connectedCount > 0 ? 'stable' : 'attention'}
          label={connectedCount > 0 ? 'Synced' : 'Offline'}
          size="sm"
        />
      </View>

      <View className="gap-3">
        {devices.map((device) => (
          <View
            key={device.id}
            className="flex-row items-center rounded-xl p-3.5"
            style={{
              backgroundColor: device.connected
                ? colors.primaryLight
                : '#F9FAFB',
              borderWidth: 1,
              borderColor: device.connected ? 'transparent' : colors.border,
            }}
          >
            <Text style={{ fontSize: 24, marginRight: 12 }}>{device.icon}</Text>
            <View className="flex-1">
              <Text variant="label">{device.name}</Text>
              <Text variant="caption" color="muted">
                {device.type}
              </Text>
            </View>
            <View className="items-end">
              {device.connected ? (
                <>
                  <View className="flex-row items-center gap-1.5">
                    <View
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: colors.success }}
                    />
                    <Text variant="caption" style={{ color: colors.success, fontWeight: '600' }}>
                      Connected
                    </Text>
                  </View>
                  <Text variant="caption" color="muted" className="mt-1">
                    🔋 {device.battery}% · {formatSyncTime(device.lastSync)}
                  </Text>
                </>
              ) : (
                <Text variant="caption" color="muted">
                  Disconnected
                </Text>
              )}
            </View>
          </View>
        ))}
      </View>
    </Card>
    </Pressable>
  );
}

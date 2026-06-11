import { View } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';

import { Text, Card, Avatar } from '@/components/ui';
import { VITAL_COLORS } from '@/constants/familyMonitoring';
import type { CaregiverLocation } from '@/types/familyMonitoring';

const statusConfig = {
  on_site: { label: 'On Site', color: VITAL_COLORS.healthScore },
  en_route: { label: 'En Route', color: VITAL_COLORS.temperature },
  off_duty: { label: 'Off Duty', color: '#8E8E93' },
};

function MapPin({ color }: { color: string }) {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
        stroke={color}
        strokeWidth={2}
      />
      <Circle cx={12} cy={9} r={2.5} fill={color} />
    </Svg>
  );
}

function formatUpdated(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  return `${Math.floor(mins / 60)}h ago`;
}

interface CaregiverLocationCardProps {
  caregiver: CaregiverLocation;
}

export function CaregiverLocationCard({ caregiver }: CaregiverLocationCardProps) {
  const status = statusConfig[caregiver.status];
  const [firstName, ...rest] = caregiver.name.split(' ');

  return (
    <Card variant="elevated">
      <View className="mb-4 flex-row items-center justify-between">
        <Text variant="h4">Caregiver Location</Text>
        <View
          className="flex-row items-center rounded-chip px-3 py-1"
          style={{ backgroundColor: `${status.color}18` }}
        >
          <View
            className="mr-1.5 h-2 w-2 rounded-full"
            style={{ backgroundColor: status.color }}
          />
          <Text variant="caption" style={{ color: status.color, fontWeight: '600' }}>
            {status.label}
          </Text>
        </View>
      </View>

      <View className="flex-row items-center gap-3">
        <Avatar
          uri={caregiver.avatar}
          firstName={firstName}
          lastName={rest.join(' ')}
          size="lg"
          showBadge
        />
        <View className="flex-1">
          <Text variant="label">{caregiver.name}</Text>
          <Text variant="caption" color="muted">
            {caregiver.role}
          </Text>
        </View>
      </View>

      <View
        className="mt-4 rounded-xl p-4"
        style={{ backgroundColor: '#F2F2F7' }}
      >
        <View className="flex-row items-center gap-2">
          <MapPin color={VITAL_COLORS.nurse} />
          <View className="flex-1">
            <Text variant="label">{caregiver.location}</Text>
            <Text variant="caption" color="muted">
              {caregiver.distance} · Updated {formatUpdated(caregiver.lastUpdated)}
            </Text>
          </View>
        </View>
        {/* Map placeholder */}
        <View
          className="mt-3 items-center justify-center rounded-lg"
          style={{
            height: 100,
            backgroundColor: '#E8F4FD',
            borderWidth: 1,
            borderColor: '#D1E9F6',
          }}
        >
          <MapPin color={VITAL_COLORS.nurse} />
          <Text variant="caption" style={{ color: VITAL_COLORS.nurse, marginTop: 8 }}>
            Live location tracking active
          </Text>
        </View>
      </View>
    </Card>
  );
}

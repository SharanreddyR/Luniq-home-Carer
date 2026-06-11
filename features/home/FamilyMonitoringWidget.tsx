import { View, ScrollView, Pressable } from 'react-native';
import { useTypedRouter } from '@/hooks/useTypedRouter';

import { Card, Text, Avatar, StatusBadge } from '@/components/ui';
import { ROUTES } from '@/constants/routes';
import { useTheme } from '@/hooks/useTheme';
import type { FamilyMember } from '@/types/dashboard';

const healthStatusMap = {
  stable: 'stable' as const,
  attention: 'attention' as const,
  critical: 'critical' as const,
};

function formatCheckIn(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const hrs = Math.floor(diff / 3600000);
  if (hrs < 1) return 'Checked in recently';
  if (hrs < 24) return `Checked in ${hrs}h ago`;
  return `Checked in ${Math.floor(hrs / 24)}d ago`;
}

interface FamilyMonitoringWidgetProps {
  members: FamilyMember[];
}

export function FamilyMonitoringWidget({ members }: FamilyMonitoringWidgetProps) {
  const router = useTypedRouter();
  const { colors } = useTheme();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerClassName="gap-3 pr-2"
    >
      {members.map((member) => (
        <Pressable
          key={member.id}
          onPress={() => router.push(ROUTES.FAMILY_MONITORING)}
          className="active:opacity-80"
        >
          <Card
            variant="elevated"
            padding="sm"
            className="w-[160px]"
          >
          <View className="items-center">
            <Avatar
              uri={member.avatar}
              firstName={member.name.split(' ')[0]}
              lastName={member.name.split(' ')[1] ?? ''}
              size="lg"
            />
            <Text variant="label" className="mt-3 text-center">
              {member.name}
            </Text>
            <Text variant="caption" color="muted">
              {member.relationship}
            </Text>
            <View className="mt-2">
              <StatusBadge
                status={healthStatusMap[member.healthStatus]}
                size="sm"
              />
            </View>
            {member.vitals?.[0] && (
              <Text variant="caption" color="muted" className="mt-2 text-center">
                {member.vitals[0].label}: {member.vitals[0].value}
              </Text>
            )}
            <Text
              variant="caption"
              style={{ color: colors.textMuted, marginTop: 6, fontSize: 11 }}
            >
              {formatCheckIn(member.lastCheckIn)}
            </Text>
          </View>
          </Card>
        </Pressable>
      ))}
    </ScrollView>
  );
}

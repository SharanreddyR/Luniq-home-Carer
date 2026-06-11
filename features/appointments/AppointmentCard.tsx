import { View } from 'react-native';

import { Card, Avatar, Text, StatusBadge } from '@/components/ui';
import { formatTime, getRelativeDateLabel } from '@/utils/date';
import { formatCurrency } from '@/utils/format';
import { useTheme } from '@/hooks/useTheme';
import type { Appointment, AppointmentStatus } from '@/types/appointment';
import type { StatusColorKey } from '@/theme/colors';

interface AppointmentCardProps {
  appointment: Appointment;
  onPress?: () => void;
  compact?: boolean;
}

const statusMap: Record<AppointmentStatus, StatusColorKey> = {
  scheduled: 'scheduled',
  confirmed: 'confirmed',
  in_progress: 'in_progress',
  completed: 'completed',
  cancelled: 'cancelled',
};

export function AppointmentCard({
  appointment,
  onPress,
  compact = false,
}: AppointmentCardProps) {
  const { colors } = useTheme();

  return (
    <Card onPress={onPress} variant="elevated">
      <View className="flex-row items-start justify-between">
        <View className="flex-1 flex-row gap-3.5">
          <Avatar uri={appointment.caregiverAvatar} size={compact ? 'md' : 'lg'} />
          <View className="flex-1">
            <Text variant="h4">{appointment.serviceName}</Text>
            <Text variant="bodySmall" color="muted">
              with {appointment.caregiverName}
            </Text>
            <View className="mt-2.5 flex-row flex-wrap items-center gap-2">
              <Text variant="label" style={{ color: colors.primary }}>
                {getRelativeDateLabel(appointment.date)}
              </Text>
              <Text variant="caption" color="muted">
                {formatTime(appointment.startTime)} – {formatTime(appointment.endTime)}
              </Text>
            </View>
          </View>
        </View>
        <StatusBadge status={statusMap[appointment.status]} size="sm" />
      </View>
      {!compact && (
        <View
          className="mt-4 flex-row items-center justify-between border-t pt-4"
          style={{ borderColor: colors.border }}
        >
          <Text variant="caption" color="muted">
            📍 {appointment.location}
          </Text>
          <Text variant="label" style={{ color: colors.text }}>
            {formatCurrency(appointment.price)}
          </Text>
        </View>
      )}
    </Card>
  );
}

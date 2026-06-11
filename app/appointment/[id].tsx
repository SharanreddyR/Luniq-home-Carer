import { View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Stack } from 'expo-router';

import { Screen, Card, Avatar, Text, Badge, Button, LoadingState } from '@/components/ui';
import { useAppointment } from '@/hooks/useAppointments';
import { formatDateTime } from '@/utils/date';
import { formatCurrency, formatDuration } from '@/utils/format';
import { useTheme } from '@/hooks/useTheme';

export default function AppointmentDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: appointment, isLoading } = useAppointment(id);
  const { colors } = useTheme();

  if (isLoading || !appointment) {
    return <LoadingState fullScreen />;
  }

  return (
    <>
      <Stack.Screen options={{ title: appointment.serviceName }} />
      <Screen>
        <Card className="mb-4">
          <View className="flex-row items-center gap-4">
            <Avatar uri={appointment.caregiverAvatar} size="xl" />
            <View className="flex-1">
              <Text variant="h3">{appointment.caregiverName}</Text>
              <Text variant="bodySmall" color="muted">
                Assigned Caregiver
              </Text>
              <Badge label={appointment.status} variant="success" />
            </View>
          </View>
        </Card>

        <Card className="mb-4">
          <DetailRow
            label="Date & Time"
            value={formatDateTime(appointment.date, appointment.startTime)}
          />
          <DetailRow
            label="Duration"
            value={formatDuration(appointment.duration)}
          />
          <DetailRow label="Location" value={appointment.location} />
          <DetailRow label="Price" value={formatCurrency(appointment.price)} />
          {appointment.notes && (
            <DetailRow label="Notes" value={appointment.notes} />
          )}
        </Card>

        <View className="mt-4 gap-3">
          <Button title="Reschedule" variant="outline" fullWidth />
          <Button
            title="Cancel Appointment"
            variant="ghost"
            fullWidth
          />
        </View>
      </Screen>
    </>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  const { colors } = useTheme();

  return (
    <View
      className="py-3"
      style={{ borderBottomWidth: 1, borderBottomColor: colors.border }}
    >
      <Text variant="caption" color="muted">
        {label}
      </Text>
      <Text variant="body" className="mt-1">
        {value}
      </Text>
    </View>
  );
}

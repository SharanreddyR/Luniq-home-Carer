import { View } from 'react-native';
import { useRouter } from 'expo-router';

import { SectionHeader, LoadingState, EmptyState } from '@/components/ui';
import { AppointmentCard } from '@/features/appointments/AppointmentCard';
import { useUpcomingAppointments } from '@/hooks/useAppointments';
import { ROUTES } from '@/constants/routes';

export function UpcomingCareSchedule() {
  const router = useRouter();
  const { data, isLoading } = useUpcomingAppointments();

  if (isLoading) {
    return (
      <View>
        <SectionHeader title="Upcoming Care Schedule" />
        <LoadingState variant="inline" size="sm" message="" />
      </View>
    );
  }

  const appointments = data?.slice(0, 3) ?? [];

  return (
    <View>
      <SectionHeader
        title="Upcoming Care Schedule"
        subtitle={`${appointments.length} visits scheduled`}
        actionLabel="View All"
        onAction={() => router.push(ROUTES.APPOINTMENTS)}
      />
      {appointments.length === 0 ? (
        <EmptyState
          variant="calendar"
          title="No upcoming visits"
          description="Book a care session to get started"
          actionLabel="Book Now"
          onAction={() => router.push(ROUTES.APPOINTMENTS)}
        />
      ) : (
        <View className="gap-3">
          {appointments.map((appointment) => (
            <AppointmentCard
              key={appointment.id}
              appointment={appointment}
              onPress={() =>
                router.push(ROUTES.APPOINTMENT_DETAIL(appointment.id) as never)
              }
            />
          ))}
        </View>
      )}
    </View>
  );
}

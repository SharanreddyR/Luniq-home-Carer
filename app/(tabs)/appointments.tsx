import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { useState } from 'react';

import { Screen, SectionHeader, Button, ListSkeleton, EmptyState } from '@/components/ui';
import { Header } from '@/components/layout/Header';
import { AppointmentCard } from '@/features/appointments/AppointmentCard';
import { useAppointments } from '@/hooks/useAppointments';
import { ROUTES } from '@/constants/routes';
import type { AppointmentStatus } from '@/types/appointment';

const FILTERS: { label: string; value: AppointmentStatus | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Upcoming', value: 'scheduled' },
  { label: 'Confirmed', value: 'confirmed' },
  { label: 'Completed', value: 'completed' },
];

export default function AppointmentsScreen() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState<AppointmentStatus | 'all'>('all');
  const { data: appointments, isLoading } = useAppointments(
    activeFilter !== 'all' ? { status: activeFilter } : undefined,
  );

  const upcoming = appointments?.filter(
    (a) => a.status === 'scheduled' || a.status === 'confirmed',
  );
  const past = appointments?.filter(
    (a) => a.status === 'completed' || a.status === 'cancelled',
  );

  if (isLoading) {
    return (
      <Screen>
        <Header title="Schedule" subtitle="Manage your care appointments" />
        <ListSkeleton count={3} />
      </Screen>
    );
  }

  return (
    <Screen>
      <Header title="Schedule" subtitle="Manage your care appointments" />

      <View className="mb-6 flex-row flex-wrap gap-2">
        {FILTERS.map((filter) => (
          <Button
            key={filter.value}
            title={filter.label}
            size="sm"
            variant={activeFilter === filter.value ? 'primary' : 'outline'}
            onPress={() => setActiveFilter(filter.value)}
          />
        ))}
      </View>

      {activeFilter === 'all' ? (
        <>
          <SectionHeader title="Upcoming" subtitle={`${upcoming?.length ?? 0} visits`} />
          {upcoming && upcoming.length > 0 ? (
            <View className="mb-8 gap-3">
              {upcoming.map((apt) => (
                <AppointmentCard
                  key={apt.id}
                  appointment={apt}
                  onPress={() =>
                    router.push(ROUTES.APPOINTMENT_DETAIL(apt.id) as never)
                  }
                />
              ))}
            </View>
          ) : (
            <EmptyState title="No upcoming visits" />
          )}

          <SectionHeader title="Past Visits" />
          <View className="gap-3">
            {past?.map((apt) => (
              <AppointmentCard
                key={apt.id}
                appointment={apt}
                compact
                onPress={() =>
                  router.push(ROUTES.APPOINTMENT_DETAIL(apt.id) as never)
                }
              />
            ))}
          </View>
        </>
      ) : (
        <View className="gap-3">
          {appointments && appointments.length > 0 ? (
            appointments.map((apt) => (
              <AppointmentCard
                key={apt.id}
                appointment={apt}
                onPress={() =>
                  router.push(ROUTES.APPOINTMENT_DETAIL(apt.id) as never)
                }
              />
            ))
          ) : (
            <EmptyState title="No appointments found" />
          )}
        </View>
      )}
    </Screen>
  );
}

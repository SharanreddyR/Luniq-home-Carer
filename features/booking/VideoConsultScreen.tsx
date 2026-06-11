import { useEffect } from 'react';
import { View } from 'react-native';

import { Screen, SectionHeader, DashboardSkeleton, ListSkeleton, Text } from '@/components/ui';
import { ScreenHeader } from '@/components/layout';
import { AnimatedSection } from '@/components/animations/AnimatedSection';
import { AppIcon } from '@/components/icons';
import { useTypedRouter } from '@/hooks/useTypedRouter';
import { useService, useServiceProviders, useTimeSlots } from '@/hooks/useServiceBooking';
import { APP_COLORS } from '@/constants/appColors';
import { getServiceTheme } from '@/constants/serviceThemes';
import { HEALTHCARE_SERVICES } from '@/constants/services';
import { useBookingStore } from '@/store/useBookingStore';
import { formatCurrency } from '@/utils/format';
import { ServiceBanner } from './ServiceBanner';
import { ScheduleVisitPicker } from './ScheduleVisitPicker';
import { BookingCTA } from './BookingCTA';
import { VideoDoctorCard } from './VideoDoctorCard';

const SERVICE_ID = 'video-consultation' as const;

export function VideoConsultScreen() {
  const router = useTypedRouter();
  const theme = getServiceTheme(SERVICE_ID);
  const service = HEALTHCARE_SERVICES[SERVICE_ID];

  const {
    providerId,
    selectedDate,
    selectedSlot,
    setProviderId,
    setSelectedDate,
    setSelectedSlot,
    setServiceId,
    setBookingType,
  } = useBookingStore();

  const { data: serviceData, isLoading: loadingService } = useService(SERVICE_ID);
  const { data: doctors, isLoading: loadingDoctors } = useServiceProviders(SERVICE_ID);
  const { data: timeSlots = [] } = useTimeSlots(selectedDate ?? '');

  const selectedDoctor = doctors?.find((d) => d.id === providerId);

  useEffect(() => {
    setServiceId(SERVICE_ID);
    setProviderId(null);
    setBookingType('scheduled');
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setSelectedDate(tomorrow.toISOString().split('T')[0]);
    setSelectedSlot(null);
  }, [setServiceId, setProviderId, setBookingType, setSelectedDate, setSelectedSlot]);

  if (loadingService || !serviceData) {
    return (
      <Screen style={{ backgroundColor: theme.screenBg }}>
        <DashboardSkeleton />
      </Screen>
    );
  }

  const canBook =
    !!selectedDoctor &&
    selectedDoctor.availability !== 'offline' &&
    !!selectedDate &&
    !!selectedSlot;

  const availableCount =
    doctors?.filter((d) => d.availability !== 'offline').length ?? 0;

  return (
    <View className="flex-1" style={{ backgroundColor: theme.screenBg }}>
      <Screen className="pb-36" style={{ backgroundColor: theme.screenBg }}>
        <ScreenHeader
          title="Video Consult"
          subtitle="Consult registered doctors online"
          onBack={() => router.back()}
        />

        <AnimatedSection index={0} className="mt-2">
          <ServiceBanner service={service} compact />
        </AnimatedSection>

        <AnimatedSection index={1} className="mb-5 mt-4">
          <View
            className="flex-row items-center rounded-card px-4 py-3"
            style={{
              backgroundColor: APP_COLORS.accentLight,
              borderWidth: 1,
              borderColor: APP_COLORS.border,
            }}
          >
            <View
              className="mr-3 h-10 w-10 items-center justify-center rounded-xl"
              style={{ backgroundColor: APP_COLORS.cardBg }}
            >
              <AppIcon name="video" size={22} color={APP_COLORS.accent} />
            </View>
            <View className="flex-1">
              <Text variant="label" style={{ fontWeight: '700', color: APP_COLORS.bannerText }}>
                Secure HD Video Call
              </Text>
              <Text variant="caption" color="muted">
                E-prescription · Consultation summary · Chat follow-up
              </Text>
            </View>
          </View>
        </AnimatedSection>

        <AnimatedSection index={2} className="mb-6">
          <SectionHeader
            title="Registered Doctors"
            subtitle={`${availableCount} verified consultants available online`}
          />
          {loadingDoctors ? (
            <ListSkeleton count={3} />
          ) : (
            <View className="gap-3">
              {doctors?.map((doctor) => (
                <VideoDoctorCard
                  key={doctor.id}
                  doctor={doctor}
                  selected={providerId === doctor.id}
                  onPress={() => setProviderId(doctor.id)}
                />
              ))}
            </View>
          )}
        </AnimatedSection>

        <AnimatedSection index={3} className="mb-6">
          <ScheduleVisitPicker
            selectedDate={selectedDate}
            selectedSlot={selectedSlot}
            timeSlots={timeSlots}
            onSelectDate={setSelectedDate}
            onSelectSlot={setSelectedSlot}
            title="Select Consultation Slot"
            accentColor={APP_COLORS.accent}
          />
        </AnimatedSection>

        {selectedDoctor && (
          <AnimatedSection index={4} className="mb-4">
            <View
              className="rounded-card px-4 py-3"
              style={{
                backgroundColor: APP_COLORS.accentLight,
                borderWidth: 1,
                borderColor: APP_COLORS.border,
              }}
            >
              <Text variant="label" style={{ fontWeight: '700' }}>
                Consultation Summary
              </Text>
              <Text variant="caption" color="muted" className="mt-1">
                {selectedDoctor.name} · {formatCurrency(selectedDoctor.hourlyRate)} ·{' '}
                {selectedDate && selectedSlot
                  ? `${selectedDate} at ${selectedSlot}`
                  : 'Select date & time'}
              </Text>
            </View>
          </AnimatedSection>
        )}
      </Screen>

      <BookingCTA
        price={selectedDoctor?.hourlyRate ?? null}
        providerName={selectedDoctor?.name}
        priceLabel={
          selectedDoctor ? `${selectedDoctor.name}'s consult fee` : 'Consultation Fee'
        }
        disabled={!canBook}
        onBookNow={() => router.push(`/services/${SERVICE_ID}/book`)}
        label="Book Video Consult"
      />
    </View>
  );
}

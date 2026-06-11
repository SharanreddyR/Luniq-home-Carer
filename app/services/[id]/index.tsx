import { useLocalSearchParams } from 'expo-router';

import { ServiceBookingScreen } from '@/features/booking/ServiceBookingScreen';
import { VideoConsultScreen } from '@/features/booking/VideoConsultScreen';
import { HEALTHCARE_SERVICES } from '@/constants/services';
import { VIDEO_CONSULT_SERVICE_ID } from '@/services/bookingService';
import type { ServiceId } from '@/types/serviceBooking';
import { Screen, EmptyState } from '@/components/ui';

export default function ServiceDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  if (!id || !(id in HEALTHCARE_SERVICES)) {
    return (
      <Screen>
        <EmptyState
          title="Service not found"
          description="The requested healthcare service does not exist"
        />
      </Screen>
    );
  }

  if (id === VIDEO_CONSULT_SERVICE_ID) {
    return <VideoConsultScreen />;
  }

  return <ServiceBookingScreen serviceId={id as ServiceId} />;
}

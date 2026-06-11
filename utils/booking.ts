import type { BookingType, ServiceProvider } from '@/types/serviceBooking';

export function getProviderRate(
  provider: ServiceProvider,
  bookingType: BookingType,
): number {
  if (bookingType === 'instant' && provider.instantRate != null) {
    return provider.instantRate;
  }
  if (bookingType === 'scheduled' && provider.scheduledRate != null) {
    return provider.scheduledRate;
  }
  return provider.hourlyRate;
}

export function filterProvidersByBookingType(
  providers: ServiceProvider[],
  bookingType: BookingType,
): ServiceProvider[] {
  return providers.filter((p) => {
    if (!p.bookingModes?.length) return true;
    return p.bookingModes.includes(bookingType);
  });
}

import { useEffect } from 'react';
import { View } from 'react-native';

import { Screen, SectionHeader, DashboardSkeleton } from '@/components/ui';
import { ScreenHeader } from '@/components/layout';
import { AnimatedSection } from '@/components/animations/AnimatedSection';
import { useTypedRouter } from '@/hooks/useTypedRouter';
import {
  useService,
  useServiceProviders,
  useTimeSlots,
  useEquipmentCatalog,
  useMedicinesCatalog,
} from '@/hooks/useServiceBooking';
import {
  CATALOG_SERVICE_IDS,
  BUY_SERVICE_IDS,
  INSTANT_BOOKING_SERVICES,
} from '@/services/bookingService';
import { APP_COLORS } from '@/constants/appColors';
import { getServiceTheme } from '@/constants/serviceThemes';
import { useBookingStore } from '@/store/useBookingStore';
import { useCartStore } from '@/store/useCartStore';
import { getProviderRate } from '@/utils/booking';
import { formatCurrency } from '@/utils/format';
import type { ServiceId } from '@/types/serviceBooking';
import { LocationSearch } from './LocationSearch';
import { AmbulanceRoutePicker } from './AmbulanceRoutePicker';
import { AmbulanceProviders } from './AmbulanceProviders';
import { NearbyProviders } from './NearbyProviders';
import { calculateAmbulanceFare } from '@/utils/ambulanceFare';
import { ServiceDetailsSection } from './ServiceDetailsSection';
import { ScheduleVisitPicker } from './ScheduleVisitPicker';
import { BookingCTA } from './BookingCTA';
import { ProductCatalog } from './ProductCatalog';
import { BookingTypeToggle } from './BookingTypeToggle';
import { EcommerceProductGrid } from './EcommerceProductGrid';
import { CartCheckoutBar } from './CartCheckoutBar';

const INDIAN_DEFAULT_LOCATION = 'Flat 402, Andheri West, Mumbai, Maharashtra 400058';
const DEMO_AMBULANCE_PICKUP = 'BTM Layout, Bengaluru, Karnataka';
const DEMO_AMBULANCE_DROP = 'Silk Board Junction, Bengaluru, Karnataka';

const PROVIDER_LABELS: Partial<Record<ServiceId, string>> = {
  'nurse-at-home': 'Nurse',
  'doctor-home-visit': 'Doctor',
  'video-consultation': 'Doctor',
  'physiotherapy': 'Therapist',
  'caretaker-booking': 'Caretaker',
  'lab-test-at-home': 'Lab',
};

interface ServiceBookingScreenProps {
  serviceId: ServiceId;
}

export function ServiceBookingScreen({ serviceId }: ServiceBookingScreenProps) {
  const router = useTypedRouter();
  const theme = getServiceTheme(serviceId);
  const {
    location,
    dropLocation,
    providerId,
    selectedDate,
    selectedSlot,
    bookingType,
    catalogMode,
    selectedProductId,
    setLocation,
    setDropLocation,
    setProviderId,
    setSelectedDate,
    setSelectedSlot,
    setServiceId,
    setBookingType,
    setCatalogMode,
    setSelectedProductId,
  } = useBookingStore();
  const clearCart = useCartStore((s) => s.clearCart);
  const cartItemCount = useCartStore((s) => s.getItemCount());

  const isCatalogService = CATALOG_SERVICE_IDS.includes(serviceId);
  const isBuyService = BUY_SERVICE_IDS.includes(serviceId);
  const isRentService = serviceId === 'medical-equipment-rental';
  const isMedicine = serviceId === 'medicine-purchase';
  const isAmbulance = serviceId === 'ambulance-booking';
  const supportsInstantBooking =
    INSTANT_BOOKING_SERVICES.includes(serviceId) || isAmbulance;
  const isInstant =
    isAmbulance ||
    (INSTANT_BOOKING_SERVICES.includes(serviceId) && bookingType === 'instant');

  const { data: service, isLoading: loadingService } = useService(serviceId);
  const { data: providers, isLoading: loadingProviders } = useServiceProviders(
    serviceId,
    location,
    supportsInstantBooking && !isBuyService && !isRentService ? bookingType : undefined,
  );
  const { data: timeSlots = [] } = useTimeSlots(selectedDate ?? '');
  const { data: equipmentCatalog = [] } = useEquipmentCatalog();
  const { data: medicinesCatalog = [] } = useMedicinesCatalog();

  const selectedProvider = providers?.find((p) => p.id === providerId);
  const catalogProducts = isMedicine ? medicinesCatalog : equipmentCatalog;
  const selectedProduct = catalogProducts.find((p) => p.id === selectedProductId);
  const providerLabel = PROVIDER_LABELS[serviceId] ?? 'Provider';

  useEffect(() => {
    setServiceId(serviceId);
    setSelectedProductId(null);
    setProviderId(null);
    setCatalogMode(isBuyService || isMedicine ? 'buy' : 'rent');
    setBookingType('instant');
    if (isBuyService) clearCart();
    setLocation('');
    setDropLocation('');
  }, [
    serviceId,
    setServiceId,
    setLocation,
    setDropLocation,
    isBuyService,
    isMedicine,
    setCatalogMode,
    setSelectedProductId,
    setBookingType,
    setProviderId,
    clearCart,
  ]);

  useEffect(() => {
    if (isCatalogService || !supportsInstantBooking) return;
    setProviderId(null);

    if (bookingType === 'instant') {
      setSelectedSlot(null);
      setSelectedDate(null);
    } else if (!selectedDate) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      setSelectedDate(tomorrow.toISOString().split('T')[0]);
    }
  }, [
    bookingType,
    isCatalogService,
    supportsInstantBooking,
    selectedDate,
    setSelectedDate,
    setSelectedSlot,
    setProviderId,
  ]);

  if (loadingService || !service) {
    return (
      <Screen style={{ backgroundColor: theme.screenBg }}>
        <DashboardSkeleton />
      </Screen>
    );
  }

  const catalogPrice =
    catalogMode === 'rent'
      ? selectedProduct?.rentPricePerDay
      : selectedProduct?.purchasePrice;

  const ambulanceFare =
    isAmbulance && selectedProvider && location.trim() && dropLocation.trim()
      ? calculateAmbulanceFare(location, dropLocation, selectedProvider)
      : null;

  const providerRate = selectedProvider
    ? getProviderRate(selectedProvider, bookingType)
    : null;

  const price = isBuyService
    ? null
    : isRentService
      ? selectedProduct
        ? (catalogPrice ?? service.basePrice)
        : null
      : isAmbulance
        ? (ambulanceFare?.fare ?? null)
        : providerRate;

  const canBook = isBuyService
    ? cartItemCount > 0
    : isRentService
      ? !!selectedProductId && !!providerId
      : isAmbulance
        ? !!location.trim() &&
          !!dropLocation.trim() &&
          !!selectedProvider &&
          selectedProvider.availability !== 'offline'
        : isInstant
          ? !!selectedProvider && selectedProvider.availability !== 'offline'
          : !!selectedProvider && !!selectedDate && !!selectedSlot;

  const bookLabel = isBuyService
    ? isMedicine
      ? 'Checkout Medicines'
      : 'Checkout Equipment'
    : isRentService
      ? 'Rent Equipment'
      : isAmbulance
        ? 'Book Available Ambulance'
        : isInstant
          ? `Book ${providerLabel} Instantly`
          : `Schedule ${providerLabel} Visit`;

  const providersTitle =
    serviceId === 'nurse-at-home'
      ? bookingType === 'instant'
        ? 'Instant Nurses'
        : 'Schedule a Nurse'
      : serviceId === 'doctor-home-visit'
        ? bookingType === 'instant'
          ? 'Instant Doctors'
          : 'Schedule a Doctor'
        : 'Select Provider';

  return (
    <View className="flex-1" style={{ backgroundColor: theme.screenBg }}>
      <Screen className="pb-36" style={{ backgroundColor: theme.screenBg }}>
        <ScreenHeader
          title={service.shortName}
          subtitle={service.description}
          onBack={() => router.back()}
        />

        <AnimatedSection index={0} className="mb-5 mt-4">
          {isAmbulance ? (
            <AmbulanceRoutePicker
              pickup={location}
              drop={dropLocation}
              onPickupChange={setLocation}
              onDropChange={setDropLocation}
              onUseDemoRoute={() => {
                setLocation(DEMO_AMBULANCE_PICKUP);
                setDropLocation(DEMO_AMBULANCE_DROP);
              }}
            />
          ) : (
            <LocationSearch
              value={location}
              onChangeText={setLocation}
              onUseCurrentLocation={() => setLocation(INDIAN_DEFAULT_LOCATION)}
            />
          )}
        </AnimatedSection>

        {supportsInstantBooking && !isAmbulance && !isBuyService && (
          <AnimatedSection index={1} className="mb-5">
            <SectionHeader
              title="Booking Type"
              subtitle="Different nurses & rates per mode"
            />
            <BookingTypeToggle
              value={bookingType}
              onChange={setBookingType}
              providerLabel={providerLabel}
              instantLabel={
                serviceId === 'nurse-at-home' ? 'Instant Nurse Care taker' : undefined
              }
              scheduledLabel={
                serviceId === 'nurse-at-home' ? 'Nurse care taker' : undefined
              }
              accentColor={theme.accent}
              chipBg={theme.chipBg}
            />
          </AnimatedSection>
        )}

        {isBuyService && (
          <AnimatedSection index={1} className="mb-6">
            <SectionHeader
              title={isMedicine ? 'Medicine Store' : 'Medical Equipment Store'}
              subtitle="10 products · Add to cart & checkout"
            />
            <EcommerceProductGrid products={catalogProducts} />
          </AnimatedSection>
        )}

        {isRentService && (
          <AnimatedSection index={2} className="mb-6">
            <SectionHeader
              title="Medical Devices"
              subtitle="10 devices available for rent"
            />
            <ProductCatalog
              products={catalogProducts}
              mode="rent"
              selectedId={selectedProductId}
              onSelect={setSelectedProductId}
              rentOnly
              accentColor={APP_COLORS.accent}
              chipBg={APP_COLORS.chipBg}
            />
          </AnimatedSection>
        )}

        {!isBuyService && isAmbulance && (
          <AnimatedSection index={1} className="mb-6">
            <AmbulanceProviders
              providers={providers ?? []}
              selectedId={providerId}
              onSelect={setProviderId}
              pickup={location}
              drop={dropLocation}
              isLoading={loadingProviders}
              accentColor={theme.accent}
            />
          </AnimatedSection>
        )}

        {!isBuyService && !isAmbulance && (
          <AnimatedSection index={supportsInstantBooking ? 3 : 2} className="mb-6">
            <NearbyProviders
              providers={providers ?? []}
              selectedId={providerId}
              onSelect={setProviderId}
              isLoading={loadingProviders}
              title={providersTitle}
              bookingType={bookingType}
              accentColor={theme.accent}
            />
          </AnimatedSection>
        )}

        {!isCatalogService && !isInstant && (
          <AnimatedSection index={supportsInstantBooking ? 4 : 3} className="mb-6">
            <ScheduleVisitPicker
              selectedDate={selectedDate}
              selectedSlot={selectedSlot}
              timeSlots={timeSlots}
              onSelectDate={setSelectedDate}
              onSelectSlot={setSelectedSlot}
              title={`Schedule ${service.shortName} Visit`}
              accentColor={theme.accent}
            />
          </AnimatedSection>
        )}

        {isAmbulance && selectedProvider && ambulanceFare && (
          <AnimatedSection index={2} className="mb-6">
            <View
              className="rounded-card px-4 py-3"
              style={{
                backgroundColor: theme.accentLight,
                borderWidth: 1,
                borderColor: `${theme.accent}30`,
              }}
            >
              <SectionHeader
                title="Ambulance Dispatch"
                subtitle={`${selectedProvider.name} · ${formatCurrency(ambulanceFare.fare)} · ${ambulanceFare.routeLabel} · ETA ~${selectedProvider.nextSlot}`}
              />
            </View>
          </AnimatedSection>
        )}

        {isInstant && selectedProvider && !isBuyService && !isAmbulance && (
          <AnimatedSection index={4} className="mb-6">
            <View
              className="rounded-card px-4 py-3"
              style={{
                backgroundColor: theme.accentLight,
                borderWidth: 1,
                borderColor: `${theme.accent}30`,
              }}
            >
              <SectionHeader
                title="Instant Arrival"
                subtitle={`${selectedProvider.name} · ${formatCurrency(getProviderRate(selectedProvider, 'instant'))} · arrives in ~${selectedProvider.nextSlot === 'Now' ? '30 mins' : selectedProvider.nextSlot}`}
              />
            </View>
          </AnimatedSection>
        )}

        {!isBuyService && (
          <AnimatedSection index={4} className="mb-4">
            <SectionHeader title="Service Details" />
            <ServiceDetailsSection service={service} />
          </AnimatedSection>
        )}
      </Screen>

      {isBuyService ? (
        <CartCheckoutBar
          disabled={!canBook}
          onCheckout={() => router.push(`/services/${serviceId}/book`)}
          label={bookLabel}
        />
      ) : (
        <BookingCTA
          price={price}
          providerName={selectedProvider?.name}
          priceLabel={
            isAmbulance && ambulanceFare
              ? `${ambulanceFare.routeLabel} fare`
              : selectedProvider
                ? `${selectedProvider.name}'s ${bookingType === 'instant' ? 'instant' : 'scheduled'} rate`
                : 'Session Price'
          }
          disabled={!canBook}
          onBookNow={() => router.push(`/services/${serviceId}/book`)}
          label={bookLabel}
        />
      )}
    </View>
  );
}

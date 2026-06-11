import { View, Image } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';

import { Screen, Card, Text, Avatar, Button, Badge } from '@/components/ui';
import { DetailRow } from '@/components/ui/DetailRow';
import { HEALTHCARE_SERVICES } from '@/constants/services';
import { APP_COLORS } from '@/constants/appColors';
import { getDeviceImage } from '@/constants/deviceImages';
import { useBookingStore } from '@/store/useBookingStore';
import { useCartStore } from '@/store/useCartStore';
import { useServiceProviders } from '@/hooks/useServiceBooking';
import { BUY_SERVICE_IDS, VIDEO_CONSULT_SERVICE_ID } from '@/services/bookingService';
import { useTypedRouter } from '@/hooks/useTypedRouter';
import { getProviderRate } from '@/utils/booking';
import { formatCurrency } from '@/utils/format';
import { formatTime } from '@/utils/date';
import type { ServiceId } from '@/types/serviceBooking';

export default function BookingConfirmScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useTypedRouter();
  const serviceId = id as ServiceId;
  const service = HEALTHCARE_SERVICES[serviceId];
  const isBuyService = BUY_SERVICE_IDS.includes(serviceId);
  const isVideoConsult = serviceId === VIDEO_CONSULT_SERVICE_ID;

  const { location, providerId, selectedDate, selectedSlot, bookingType } =
    useBookingStore();
  const cartItems = useCartStore((s) => s.items);
  const cartTotal = useCartStore((s) => s.getTotal());
  const clearCart = useCartStore((s) => s.clearCart);

  const { data: providers } = useServiceProviders(
    serviceId,
    undefined,
    bookingType,
  );
  const provider = providers?.find((p) => p.id === providerId);

  if (!service) {
    return (
      <Screen>
        <Text variant="body">Service not found.</Text>
      </Screen>
    );
  }

  if (isBuyService && cartItems.length === 0) {
    return (
      <Screen>
        <Text variant="body">Your cart is empty. Please add products.</Text>
      </Screen>
    );
  }

  if (!isBuyService && !provider) {
    return (
      <Screen>
        <Text variant="body">Booking details incomplete. Please go back.</Text>
      </Screen>
    );
  }

  const total = isBuyService
    ? cartTotal
    : getProviderRate(provider!, bookingType);

  const confirmLabel = isBuyService
    ? 'Place Order'
    : bookingType === 'instant'
      ? 'Confirm Instant Booking'
      : 'Confirm Scheduled Visit';

  const handleConfirm = () => {
    if (isBuyService) clearCart();
    router.push('/appointments');
  };

  return (
    <>
      <Stack.Screen options={{ title: 'Confirm Order' }} />
      <Screen style={{ backgroundColor: APP_COLORS.screenBg }}>
        <Card variant="filled" className="mb-6" style={{ backgroundColor: APP_COLORS.accentLight }}>
          <Text variant="overline" style={{ color: APP_COLORS.accent }}>
            {isBuyService ? 'ORDER SUMMARY' : 'BOOKING SUMMARY'}
          </Text>
          <Text variant="h3" className="mt-2">
            {service.name}
          </Text>
        </Card>

        {isBuyService ? (
          <Card className="mb-4">
            <Text variant="label" className="mb-3" style={{ fontWeight: '700' }}>
              {cartItems.length} item{cartItems.length > 1 ? 's' : ''} in your order
            </Text>
            {cartItems.map(({ product, quantity }) => {
              const localImage = getDeviceImage(product.id);
              return (
              <View key={product.id} className="mb-3 flex-row gap-3 border-b border-gray-100 pb-3">
                {localImage ? (
                  <Image
                    source={localImage}
                    style={{ width: 56, height: 56, borderRadius: 10, backgroundColor: '#FFF' }}
                    resizeMode="contain"
                  />
                ) : product.imageUrl ? (
                  <Image
                    source={{ uri: product.imageUrl }}
                    style={{ width: 56, height: 56, borderRadius: 10 }}
                    resizeMode="cover"
                  />
                ) : null}
                <View className="flex-1">
                  <Text variant="label" numberOfLines={1}>
                    {product.name}
                  </Text>
                  <Text variant="caption" color="muted">
                    {product.brand} · Qty {quantity}
                  </Text>
                  <Text variant="label" style={{ color: APP_COLORS.accent, fontWeight: '700' }}>
                    {formatCurrency((product.purchasePrice ?? 0) * quantity)}
                  </Text>
                </View>
              </View>
            );
            })}
          </Card>
        ) : (
          <Card className="mb-4">
            <View className="flex-row items-center gap-4">
              <Avatar
                uri={provider!.avatar}
                firstName={provider!.name.split(' ')[0]}
                lastName={provider!.name.split(' ')[1] ?? ''}
                size="lg"
              />
              <View className="flex-1">
                <Text variant="h4">{provider!.name}</Text>
                <Text variant="caption" color="muted">
                  {provider!.title}
                </Text>
                <Badge
                  label={isVideoConsult ? 'Verified Doctor' : 'Verified Provider'}
                  variant="success"
                />
              </View>
            </View>
          </Card>
        )}

        <Card className="mb-4">
          {!isBuyService && (
            <>
              {isVideoConsult ? (
                <>
                  <DetailRow label="Consultation Type" value="Video Consultation" />
                  <DetailRow label="Date" value={selectedDate ?? '—'} />
                  <DetailRow
                    label="Time"
                    value={selectedSlot ? formatTime(selectedSlot) : '—'}
                  />
                  <DetailRow
                    label="Consult Fee"
                    value={formatCurrency(provider!.hourlyRate)}
                  />
                </>
              ) : (
                <>
                  <DetailRow
                    label="Booking Type"
                    value={
                      bookingType === 'instant' || serviceId === 'ambulance-booking'
                        ? 'Instant Booking'
                        : 'Scheduled Visit'
                    }
                  />
                  {bookingType === 'scheduled' && serviceId !== 'ambulance-booking' && (
                    <>
                      <DetailRow label="Date" value={selectedDate ?? '—'} />
                      <DetailRow
                        label="Time"
                        value={selectedSlot ? formatTime(selectedSlot) : '—'}
                      />
                    </>
                  )}
                  {bookingType === 'instant' && (
                    <DetailRow
                      label="Arrival"
                      value={
                        provider!.nextSlot === 'Now'
                          ? 'Within 30 mins'
                          : provider!.nextSlot
                      }
                    />
                  )}
                  <DetailRow
                    label="Rate"
                    value={formatCurrency(getProviderRate(provider!, bookingType))}
                  />
                </>
              )}
            </>
          )}
          <DetailRow
            label={isBuyService ? 'Delivery Address' : 'Location'}
            value={location}
          />
          <DetailRow
            label="Total"
            value={formatCurrency(total)}
            valueColor={APP_COLORS.accent}
          />
        </Card>

        <View className="mt-6 gap-3">
          <Button title={confirmLabel} fullWidth size="lg" onPress={handleConfirm} />
          <Button
            title="Cancel"
            variant="outline"
            fullWidth
            onPress={() => router.back()}
          />
        </View>
      </Screen>
    </>
  );
}

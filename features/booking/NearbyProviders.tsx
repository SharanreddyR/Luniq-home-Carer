import { View } from 'react-native';

import { SectionHeader, ListSkeleton, EmptyState } from '@/components/ui';
import { ProviderCard } from './ProviderCard';
import { getProviderRate } from '@/utils/booking';
import type { BookingType, ServiceProvider } from '@/types/serviceBooking';

interface NearbyProvidersProps {
  providers: ServiceProvider[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  isLoading?: boolean;
  title?: string;
  bookingType?: BookingType;
  accentColor?: string;
}

export function NearbyProviders({
  providers,
  selectedId,
  onSelect,
  isLoading = false,
  title = 'Nearby Providers',
  bookingType = 'instant',
  accentColor = '#2D6A5E',
}: NearbyProvidersProps) {
  if (isLoading) {
    return (
      <View>
        <SectionHeader title={title} />
        <ListSkeleton count={2} />
      </View>
    );
  }

  if (providers.length === 0) {
    return (
      <EmptyState
        variant="search"
        title="No providers available"
        description="Try switching booking type or change your location"
      />
    );
  }

  const available = providers.filter((p) => p.availability !== 'offline').length;
  const rateLabel = bookingType === 'instant' ? ' /instant' : ' /visit';

  return (
    <View>
      <SectionHeader
        title={title}
        subtitle={`${available} available for ${bookingType === 'instant' ? 'instant' : 'scheduled'} booking`}
      />
      <View className="gap-3">
        {providers.map((provider) => (
          <ProviderCard
            key={provider.id}
            provider={provider}
            selected={selectedId === provider.id}
            onPress={() => onSelect(provider.id)}
            displayRate={getProviderRate(provider, bookingType)}
            rateLabel={rateLabel}
            accentColor={accentColor}
          />
        ))}
      </View>
    </View>
  );
}

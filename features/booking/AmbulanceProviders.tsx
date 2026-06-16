import { View } from 'react-native';

import { SectionHeader, ListSkeleton, EmptyState, Text } from '@/components/ui';
import { Card, Avatar } from '@/components/ui';
import { AvailabilityBadge } from './AvailabilityBadge';
import { formatCurrency, formatRating } from '@/utils/format';
import { calculateAmbulanceFare } from '@/utils/ambulanceFare';
import type { ServiceProvider } from '@/types/serviceBooking';

interface AmbulanceProvidersProps {
  providers: ServiceProvider[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  pickup: string;
  drop: string;
  isLoading?: boolean;
  accentColor?: string;
}

export function AmbulanceProviders({
  providers,
  selectedId,
  onSelect,
  pickup,
  drop,
  isLoading = false,
  accentColor = '#EB5757',
}: AmbulanceProvidersProps) {
  if (isLoading) {
    return (
      <View>
        <SectionHeader title="Nearby Ambulances" />
        <ListSkeleton count={2} />
      </View>
    );
  }

  if (!pickup.trim() || !drop.trim()) {
    return (
      <EmptyState
        variant="search"
        title="Add pickup & drop locations"
        description="Enter both locations to see nearby ambulances and route fare"
      />
    );
  }

  if (providers.length === 0) {
    return (
      <EmptyState
        variant="search"
        title="No ambulances available"
        description="Try a different route or check again shortly"
      />
    );
  }

  const available = providers.filter((p) => p.availability !== 'offline').length;

  return (
    <View>
      <SectionHeader
        title="Nearby Ambulances"
        subtitle={`${available} available · fares based on your route`}
      />
      <View className="gap-3">
        {providers.map((provider) => {
          const fareEstimate = calculateAmbulanceFare(pickup, drop, provider);
          const [firstName, ...rest] = provider.name.split(' ');
          const selected = selectedId === provider.id;

          return (
            <Card
              key={provider.id}
              onPress={() => onSelect(provider.id)}
              variant={selected ? 'filled' : 'elevated'}
              padding="sm"
              className={selected ? 'border-2' : ''}
              style={selected ? { borderColor: accentColor, backgroundColor: '#FFFFFF' } : undefined}
            >
              <View className="flex-row gap-3">
                <Avatar
                  uri={provider.avatar}
                  firstName={firstName}
                  lastName={rest.join(' ')}
                  size="md"
                  showBadge={provider.isVerified}
                />
                <View className="flex-1">
                  <View className="flex-row items-start justify-between">
                    <View className="flex-1 pr-2">
                      <Text variant="label" style={{ fontWeight: '700' }}>
                        {provider.name}
                      </Text>
                      <Text variant="caption" color="muted">
                        {provider.title}
                      </Text>
                    </View>
                    <AvailabilityBadge
                      status={provider.availability}
                      nextSlot={provider.nextSlot}
                      size="sm"
                    />
                  </View>

                  <View className="mt-1.5 flex-row items-center gap-3">
                    <Text variant="caption" style={{ color: '#F59E0B', fontWeight: '600' }}>
                      ★ {formatRating(provider.rating)} ({provider.reviewCount})
                    </Text>
                    <Text variant="caption" color="muted">
                      📍 {provider.distance}
                    </Text>
                  </View>

                  {fareEstimate && (
                    <View
                      className="mt-2 rounded-lg px-2.5 py-2"
                      style={{ backgroundColor: `${accentColor}12` }}
                    >
                      <Text variant="caption" color="muted">
                        {fareEstimate.routeLabel}
                      </Text>
                      <View className="mt-0.5 flex-row items-baseline justify-between">
                        <Text variant="label" style={{ color: accentColor, fontWeight: '800' }}>
                          {formatCurrency(fareEstimate.fare)}
                          <Text variant="caption" color="muted">
                            {' '}
                            route fare
                          </Text>
                        </Text>
                        <Text variant="caption" color="muted">
                          {fareEstimate.distanceKm} km · ~{fareEstimate.durationMins} min
                        </Text>
                      </View>
                    </View>
                  )}

                  {provider.specialties && provider.specialties.length > 0 && (
                    <Text variant="caption" color="muted" className="mt-1.5">
                      {provider.specialties.join(' · ')}
                    </Text>
                  )}
                </View>
              </View>
            </Card>
          );
        })}
      </View>
    </View>
  );
}

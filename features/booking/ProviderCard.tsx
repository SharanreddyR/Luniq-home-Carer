import { View } from 'react-native';

import { Card, Avatar, Text } from '@/components/ui';
import { AvailabilityBadge } from './AvailabilityBadge';
import { formatCurrency, formatRating } from '@/utils/format';
import type { ServiceProvider } from '@/types/serviceBooking';

interface ProviderCardProps {
  provider: ServiceProvider;
  selected?: boolean;
  onPress?: () => void;
  displayRate: number;
  rateLabel?: string;
  accentColor?: string;
}

export function ProviderCard({
  provider,
  selected = false,
  onPress,
  displayRate,
  rateLabel = '/session',
  accentColor = '#2D6A5E',
}: ProviderCardProps) {
  const [firstName, ...rest] = provider.name.split(' ');

  return (
    <Card
      onPress={onPress}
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

          <View className="mt-1.5 flex-row items-center justify-between">
            <Text variant="label" style={{ color: accentColor, fontWeight: '700' }}>
              {formatCurrency(displayRate)}
              <Text variant="caption" color="muted">
                {rateLabel}
              </Text>
            </Text>
            <Text variant="caption" color="muted">
              {provider.experience} yrs
            </Text>
          </View>
        </View>
      </View>
    </Card>
  );
}

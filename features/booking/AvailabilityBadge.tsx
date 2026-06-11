import { View } from 'react-native';

import { Text } from '@/components/ui';
import type { ProviderAvailability } from '@/types/serviceBooking';

const config: Record<
  ProviderAvailability,
  { label: string; color: string; bg: string; dot: string }
> = {
  available: { label: 'Available', color: '#27AE60', bg: '#E8F8EF', dot: '#27AE60' },
  busy: { label: 'Busy', color: '#D4A012', bg: '#FEF9E8', dot: '#F2C94C' },
  offline: { label: 'Offline', color: '#6B7280', bg: '#F3F4F6', dot: '#9CA3AF' },
};

interface AvailabilityBadgeProps {
  status: ProviderAvailability;
  nextSlot?: string;
  size?: 'sm' | 'md';
}

export function AvailabilityBadge({
  status,
  nextSlot,
  size = 'md',
}: AvailabilityBadgeProps) {
  const c = config[status];

  return (
    <View className="items-end">
      <View
        className={`flex-row items-center rounded-chip ${size === 'sm' ? 'px-2 py-0.5' : 'px-3 py-1'}`}
        style={{ backgroundColor: c.bg }}
      >
        <View
          className="mr-1.5 rounded-full"
          style={{
            width: size === 'sm' ? 6 : 8,
            height: size === 'sm' ? 6 : 8,
            backgroundColor: c.dot,
          }}
        />
        <Text
          variant="caption"
          style={{ color: c.color, fontWeight: '600' }}
        >
          {c.label}
        </Text>
      </View>
      {nextSlot && status !== 'offline' && (
        <Text variant="caption" color="muted" className="mt-1">
          Next: {nextSlot}
        </Text>
      )}
    </View>
  );
}

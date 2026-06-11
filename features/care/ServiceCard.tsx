import { View } from 'react-native';

import { Card, Text, Badge } from '@/components/ui';
import { formatCurrency, formatDuration, formatRating } from '@/utils/format';
import { useTheme } from '@/hooks/useTheme';
import type { CareService } from '@/types/care';

interface ServiceCardProps {
  service: CareService;
  onPress?: () => void;
}

export function ServiceCard({ service, onPress }: ServiceCardProps) {
  const { colors } = useTheme();

  return (
    <Card onPress={onPress} className="min-w-[160px] flex-1">
      <View className="flex-row items-start justify-between">
        <View
          className="h-10 w-10 items-center justify-center rounded-xl"
          style={{ backgroundColor: colors.primaryLight }}
        >
          <Text variant="h4" style={{ color: colors.primary }}>
            {service.icon === 'pill' ? '💊' : service.icon === 'fitness' ? '🏃' : '❤️'}
          </Text>
        </View>
        {service.isPopular && <Badge label="Popular" variant="warning" />}
      </View>
      <Text variant="h4" className="mt-3">
        {service.name}
      </Text>
      <Text variant="caption" color="muted" numberOfLines={2} className="mt-1">
        {service.description}
      </Text>
      <View className="mt-3 flex-row items-center justify-between">
        <Text variant="label" style={{ color: colors.primary }}>
          {formatCurrency(service.price)}
        </Text>
        <Text variant="caption" color="muted">
          {formatDuration(service.duration)}
        </Text>
      </View>
      <Text variant="caption" color="muted" className="mt-1">
        ★ {formatRating(service.rating)} · {service.reviewCount} reviews
      </Text>
    </Card>
  );
}

import { View } from 'react-native';

import { Text } from '@/components/ui';
import { AppIcon, type AppIconName } from '@/components/icons';
import { APP_COLORS } from '@/constants/appColors';
import type { ServiceConfig } from '@/types/serviceBooking';

interface ServiceBannerProps {
  service: ServiceConfig;
  compact?: boolean;
}

export function ServiceBanner({ service, compact = false }: ServiceBannerProps) {
  const iconName = (service.icon as AppIconName) || 'home';

  if (compact) {
    return (
      <View
        className="flex-row items-center rounded-card px-3 py-3"
        style={{
          backgroundColor: APP_COLORS.bannerBg,
          borderWidth: 1,
          borderColor: APP_COLORS.border,
        }}
      >
        <View
          className="mr-3 h-10 w-10 items-center justify-center rounded-xl"
          style={{ backgroundColor: APP_COLORS.cardBg }}
        >
          <AppIcon name={iconName} size={20} color={APP_COLORS.accent} />
        </View>
        <View className="flex-1">
          <Text variant="label" style={{ color: APP_COLORS.bannerText, fontWeight: '700' }}>
            {service.shortName}
          </Text>
          <Text
            variant="caption"
            numberOfLines={1}
            style={{ color: APP_COLORS.textMuted, marginTop: 2 }}
          >
            {service.description}
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View
      className="rounded-card p-5"
      style={{
        backgroundColor: APP_COLORS.bannerBg,
        borderWidth: 1,
        borderColor: APP_COLORS.border,
      }}
    >
      <View className="flex-row items-start justify-between">
        <View className="flex-1 pr-4">
          <Text variant="overline" style={{ color: APP_COLORS.accent }}>
            HEALTHCARE SERVICE
          </Text>
          <Text variant="h2" style={{ color: APP_COLORS.bannerText, marginTop: 4 }}>
            {service.name}
          </Text>
          <Text variant="bodySmall" style={{ color: APP_COLORS.textMuted, marginTop: 8 }}>
            {service.description}
          </Text>
        </View>
        <View
          className="h-14 w-14 items-center justify-center rounded-2xl"
          style={{ backgroundColor: APP_COLORS.cardBg }}
        >
          <AppIcon name={iconName} size={28} color={APP_COLORS.accent} />
        </View>
      </View>

      <View className="mt-4 flex-row flex-wrap gap-2">
        {service.features.slice(0, 3).map((feature) => (
          <View
            key={feature}
            className="rounded-chip px-3 py-1"
            style={{ backgroundColor: APP_COLORS.cardBg }}
          >
            <Text variant="caption" style={{ color: APP_COLORS.accent, fontWeight: '600' }}>
              {feature}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

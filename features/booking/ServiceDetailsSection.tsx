import { View } from 'react-native';

import { Card, Text } from '@/components/ui';
import { useTheme } from '@/hooks/useTheme';
import type { ServiceConfig } from '@/types/serviceBooking';

interface ServiceDetailsSectionProps {
  service: ServiceConfig;
}

export function ServiceDetailsSection({ service }: ServiceDetailsSectionProps) {
  const { colors } = useTheme();

  return (
    <Card variant="outlined">
      <Text variant="h4" className="mb-3">
        About This Service
      </Text>
      <Text variant="bodySmall" color="secondary" style={{ lineHeight: 24 }}>
        {service.longDescription}
      </Text>

      <View
        className="my-4 h-px"
        style={{ backgroundColor: colors.border }}
      />

      <Text variant="label" className="mb-3">
        What's Included
      </Text>
      {service.includes.map((item, index) => (
        <View key={item} className="mb-2.5 flex-row items-start gap-2.5">
          <View
            className="mt-0.5 h-5 w-5 items-center justify-center rounded-full"
            style={{ backgroundColor: service.bgColor }}
          >
            <Text
              variant="caption"
              style={{ color: service.accentColor, fontWeight: '700' }}
            >
              {index + 1}
            </Text>
          </View>
          <Text variant="bodySmall" color="secondary" className="flex-1">
            {item}
          </Text>
        </View>
      ))}
    </Card>
  );
}

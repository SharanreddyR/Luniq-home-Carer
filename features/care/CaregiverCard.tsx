import { View } from 'react-native';

import { Card, Avatar, Text, Badge } from '@/components/ui';
import { formatCurrency, formatRating } from '@/utils/format';
import { useTheme } from '@/hooks/useTheme';
import type { Caregiver } from '@/types/care';

interface CaregiverCardProps {
  caregiver: Caregiver;
  onPress?: () => void;
}

export function CaregiverCard({ caregiver, onPress }: CaregiverCardProps) {
  const { colors } = useTheme();

  return (
    <Card onPress={onPress}>
      <View className="flex-row gap-3">
        <Avatar
          uri={caregiver.avatar}
          firstName={caregiver.firstName}
          lastName={caregiver.lastName}
          size="lg"
          showBadge={caregiver.isVerified}
        />
        <View className="flex-1">
          <View className="flex-row items-center gap-2">
            <Text variant="h4">
              {caregiver.firstName} {caregiver.lastName}
            </Text>
            {caregiver.isVerified && <Badge label="Verified" variant="success" />}
          </View>
          <Text variant="bodySmall" color="muted">
            {caregiver.title}
          </Text>
          <View className="mt-2 flex-row items-center gap-3">
            <Text variant="caption" style={{ color: colors.accent }}>
              ★ {formatRating(caregiver.rating)} ({caregiver.reviewCount})
            </Text>
            <Text variant="caption" color="muted">
              {caregiver.experience} yrs exp
            </Text>
          </View>
          <Text variant="label" style={{ color: colors.primary, marginTop: 6 }}>
            {formatCurrency(caregiver.hourlyRate)}/hr
          </Text>
        </View>
      </View>
      <View className="mt-3 flex-row flex-wrap gap-1.5">
        {caregiver.specialties.slice(0, 3).map((specialty) => (
          <Badge key={specialty} label={specialty} variant="info" />
        ))}
      </View>
    </Card>
  );
}

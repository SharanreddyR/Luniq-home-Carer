import { View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Stack } from 'expo-router';

import { Screen, Card, Avatar, Text, Badge, Button, LoadingState } from '@/components/ui';
import { useCaregiver } from '@/hooks/useCaregivers';
import { formatCurrency, formatRating } from '@/utils/format';
import { useTheme } from '@/hooks/useTheme';

export default function CaregiverDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: caregiver, isLoading } = useCaregiver(id);
  const { colors } = useTheme();

  if (isLoading || !caregiver) {
    return <LoadingState fullScreen />;
  }

  return (
    <>
      <Stack.Screen
        options={{ title: `${caregiver.firstName} ${caregiver.lastName}` }}
      />
      <Screen>
        <View className="mb-6 items-center">
          <Avatar
            uri={caregiver.avatar}
            firstName={caregiver.firstName}
            lastName={caregiver.lastName}
            size="xl"
            showBadge={caregiver.isVerified}
          />
          <Text variant="h2" className="mt-4">
            {caregiver.firstName} {caregiver.lastName}
          </Text>
          <Text variant="body" color="muted">
            {caregiver.title}
          </Text>
          <View className="mt-2 flex-row items-center gap-2">
            <Text variant="label" style={{ color: colors.accent }}>
              ★ {formatRating(caregiver.rating)} ({caregiver.reviewCount} reviews)
            </Text>
            <Text variant="caption" color="muted">
              · {caregiver.experience} years
            </Text>
          </View>
        </View>

        <Card className="mb-4">
          <Text variant="h4" className="mb-2">
            About
          </Text>
          <Text variant="bodySmall" color="secondary">
            {caregiver.bio}
          </Text>
        </Card>

        <Card className="mb-4">
          <Text variant="h4" className="mb-3">
            Specialties
          </Text>
          <View className="flex-row flex-wrap gap-2">
            {caregiver.specialties.map((s) => (
              <Badge key={s} label={s} variant="info" />
            ))}
          </View>
        </Card>

        <Card className="mb-4">
          <Text variant="h4" className="mb-3">
            Certifications
          </Text>
          {caregiver.certifications.map((cert) => (
            <Text key={cert} variant="bodySmall" className="mb-1">
              ✓ {cert}
            </Text>
          ))}
        </Card>

        <Card className="mb-6">
          <Text variant="h4" className="mb-2">
            Rate
          </Text>
          <Text variant="h2" style={{ color: colors.primary }}>
            {formatCurrency(caregiver.hourlyRate)}
            <Text variant="bodySmall" color="muted">
              /hour
            </Text>
          </Text>
        </Card>

        <Button title="Book Appointment" fullWidth />
      </Screen>
    </>
  );
}

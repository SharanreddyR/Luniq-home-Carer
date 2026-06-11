import { View, Pressable, Share, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Path } from 'react-native-svg';

import { Screen, Text, Button, LoadingState } from '@/components/ui';
import { EmergencyHealthCardView } from '@/features/emergency/EmergencyHealthCardView';
import { EmergencyContactCard } from '@/features/emergency/EmergencyContactCard';
import { useEmergencyHealthCard } from '@/hooks/useEmergency';
import { EMERGENCY_COLORS } from '@/constants/emergency';

function BackIcon() {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Path
        d="M19 12H5M12 19l-7-7 7-7"
        stroke={EMERGENCY_COLORS.text}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default function EmergencyHealthCardScreen() {
  const router = useRouter();
  const { data: healthCard, isLoading } = useEmergencyHealthCard();

  const handleShare = async () => {
    if (!healthCard) return;
    try {
      await Share.share({
        message: [
          '🏥 LUNIQ EMERGENCY HEALTH CARD',
          `Blood Group: ${healthCard.bloodGroup}`,
          `Allergies: ${healthCard.allergies.join(', ')}`,
          `Conditions: ${healthCard.conditions.join(', ')}`,
          `Medications: ${healthCard.medications.join(', ')}`,
          `Insurance: ${healthCard.insurance.provider} (${healthCard.insurance.policyNumber})`,
          `Emergency: ${healthCard.emergencyContacts[0]?.phone ?? 'N/A'}`,
        ].join('\n'),
        title: 'Emergency Health Card',
      });
    } catch {
      Alert.alert('Share Failed', 'Unable to share health card.');
    }
  };

  if (isLoading || !healthCard) {
    return (
      <Screen style={{ backgroundColor: EMERGENCY_COLORS.background }}>
        <LoadingState fullScreen />
      </Screen>
    );
  }

  return (
    <View className="flex-1" style={{ backgroundColor: EMERGENCY_COLORS.background }}>
      <Screen style={{ backgroundColor: EMERGENCY_COLORS.background }} className="pb-8">
        <Pressable
          onPress={() => router.back()}
          className="mb-4 flex-row items-center gap-2 pt-2 active:opacity-70"
          accessibilityLabel="Go back"
        >
          <BackIcon />
          <Text variant="bodySmall" color="muted">
            Back
          </Text>
        </Pressable>

        <Text
          variant="overline"
          style={{ color: EMERGENCY_COLORS.primary, letterSpacing: 2 }}
        >
          LIFE-SAVING INFO
        </Text>
        <Text variant="h2" style={{ color: EMERGENCY_COLORS.text, marginTop: 4 }}>
          Emergency Health Card
        </Text>
        <Text variant="bodySmall" color="muted" className="mb-6 mt-1">
          Show this to first responders
        </Text>

        <EmergencyHealthCardView data={healthCard} />

        <Text variant="h4" className="mb-4 mt-8">
          Emergency Contacts
        </Text>
        {healthCard.emergencyContacts.map((contact) => (
          <EmergencyContactCard key={contact.id} contact={contact} />
        ))}

        <View className="mt-6 gap-3">
          <Button
            title="Share Medical Records"
            onPress={handleShare}
            fullWidth
            size="lg"
            variant="danger"
          />
        </View>
      </Screen>
    </View>
  );
}

import { View, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Path } from 'react-native-svg';

import { Screen, Text, LoadingState } from '@/components/ui';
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

export default function EmergencyContactsScreen() {
  const router = useRouter();
  const { data: healthCard, isLoading } = useEmergencyHealthCard();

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
          EMERGENCY
        </Text>
        <Text variant="h2" style={{ color: EMERGENCY_COLORS.text, marginTop: 4 }}>
          Emergency Contacts
        </Text>
        <Text variant="bodySmall" color="muted" className="mb-6 mt-1">
          Tap to call instantly — large buttons for easy access
        </Text>

        {healthCard.emergencyContacts.map((contact) => (
          <EmergencyContactCard key={contact.id} contact={contact} />
        ))}

        <View
          className="mt-4 rounded-xl p-4"
          style={{
            backgroundColor: EMERGENCY_COLORS.primaryLight,
            borderWidth: 1,
            borderColor: EMERGENCY_COLORS.primary,
          }}
        >
          <Text variant="label" style={{ color: EMERGENCY_COLORS.primaryDark }}>
            In case of emergency
          </Text>
          <Text variant="bodySmall" color="muted" className="mt-2">
            If you cannot reach your contacts, dial 911 immediately. Your
            location and health card can be shared automatically.
          </Text>
        </View>
      </Screen>
    </View>
  );
}

import { View, Alert, Linking, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Path } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Screen, Text, LoadingState } from '@/components/ui';
import { SOSPulseButton } from './SOSPulseButton';
import { SOSActionButton } from './SOSActionButton';
import { EmergencyHealthCardView } from './EmergencyHealthCardView';
import { AnimatedSection } from '@/features/home/AnimatedSection';
import { SOS_ACTIONS, EMERGENCY_COLORS, EMERGENCY_ROUTES } from '@/constants/emergency';
import { useEmergencyHealthCard, useDispatchAmbulance } from '@/hooks/useEmergency';
import type { SOSAction } from '@/types/emergency';

function BackIcon({ color }: { color: string }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Path
        d="M19 12H5M12 19l-7-7 7-7"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function EmergencyScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { data: healthCard, isLoading } = useEmergencyHealthCard();
  const dispatchAmbulance = useDispatchAmbulance();

  const handleSOS = () => {
    Alert.alert(
      'Emergency SOS Activated',
      'An ambulance is being dispatched to your location. Stay calm — help is on the way.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Confirm SOS',
          style: 'destructive',
          onPress: async () => {
            await dispatchAmbulance.mutateAsync();
            router.push(EMERGENCY_ROUTES.TRACKING as never);
          },
        },
      ],
    );
  };

  const handleAction = (action: SOSAction) => {
    switch (action.id) {
      case 'share-location':
        Alert.alert(
          'Location Shared',
          'Your GPS location has been sent to all emergency contacts and first responders.',
          [{ text: 'OK' }],
        );
        break;
      case 'call-ambulance':
        handleSOS();
        break;
      default:
        if (action.route) {
          router.push(action.route as never);
        }
    }
  };

  if (isLoading || !healthCard) {
    return (
      <Screen style={{ backgroundColor: EMERGENCY_COLORS.background }}>
        <LoadingState message="Loading emergency module..." fullScreen />
      </Screen>
    );
  }

  return (
    <View className="flex-1" style={{ backgroundColor: EMERGENCY_COLORS.background }}>
      <Screen
        style={{ backgroundColor: EMERGENCY_COLORS.background }}
        className="pb-8"
      >
        <Pressable
          onPress={() => router.back()}
          className="mb-2 flex-row items-center gap-2 pt-2 active:opacity-70"
          style={{ paddingTop: insets.top > 0 ? 0 : 8 }}
          accessibilityLabel="Go back"
        >
          <BackIcon color={EMERGENCY_COLORS.text} />
          <Text variant="bodySmall" color="muted">
            Back
          </Text>
        </Pressable>

        <AnimatedSection index={0}>
          <View className="items-center py-6">
            <Text
              variant="overline"
              style={{ color: EMERGENCY_COLORS.primary, letterSpacing: 2 }}
            >
              EMERGENCY
            </Text>
            <Text
              variant="h2"
              style={{ color: EMERGENCY_COLORS.text, marginTop: 4 }}
            >
              SOS Dashboard
            </Text>
            <Text variant="bodySmall" color="muted" className="mt-1 text-center">
              Life-saving help is one tap away
            </Text>
          </View>
        </AnimatedSection>

        <AnimatedSection index={1} className="mb-8 items-center">
          <SOSPulseButton onPress={handleSOS} />
        </AnimatedSection>

        <AnimatedSection index={2} className="mb-8">
          <EmergencyHealthCardView
            data={healthCard}
            compact
            onViewContacts={() =>
              router.push(EMERGENCY_ROUTES.HEALTH_CARD as never)
            }
          />
        </AnimatedSection>

        <AnimatedSection index={3} className="mb-4">
          <Text
            variant="h4"
            style={{ color: EMERGENCY_COLORS.text, marginBottom: 16 }}
          >
            Emergency Actions
          </Text>
          <View className="gap-3">
            {SOS_ACTIONS.map((action) => (
              <SOSActionButton
                key={action.id}
                action={action}
                onPress={() => handleAction(action)}
              />
            ))}
          </View>
        </AnimatedSection>

        <AnimatedSection index={4} className="mt-4">
          <Pressable
            onPress={() => router.push(EMERGENCY_ROUTES.CONTACTS as never)}
            className="flex-row items-center justify-center rounded-xl py-4 active:opacity-80"
            style={{
              borderWidth: 1.5,
              borderColor: EMERGENCY_COLORS.primary,
              minHeight: 56,
            }}
            accessibilityRole="button"
            accessibilityLabel="View all emergency contacts"
          >
            <Text
              variant="button"
              style={{ color: EMERGENCY_COLORS.primary, fontWeight: '700' }}
            >
              View Emergency Contacts →
            </Text>
          </Pressable>
        </AnimatedSection>
      </Screen>
    </View>
  );
}

import { View, Pressable, Linking, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Path } from 'react-native-svg';

import { Screen, Text, Button, LoadingState } from '@/components/ui';
import { AmbulanceTracker } from '@/features/emergency/AmbulanceTracker';
import { useAmbulanceTracking } from '@/hooks/useEmergency';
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

export default function AmbulanceTrackingScreen() {
  const router = useRouter();
  const { data: tracking, isLoading } = useAmbulanceTracking();

  const handleCallDriver = () => {
    if (!tracking) return;
    Linking.openURL(`tel:${tracking.driverPhone.replace(/\D/g, '')}`);
  };

  const handleCancel = () => {
    Alert.alert(
      'Cancel Ambulance?',
      'Are you sure you want to cancel the emergency request?',
      [
        { text: 'Keep Waiting', style: 'cancel' },
        {
          text: 'Cancel Request',
          style: 'destructive',
          onPress: () => router.back(),
        },
      ],
    );
  };

  if (isLoading || !tracking) {
    return (
      <Screen style={{ backgroundColor: EMERGENCY_COLORS.background }}>
        <LoadingState message="Connecting to ambulance..." fullScreen />
      </Screen>
    );
  }

  return (
    <View className="flex-1" style={{ backgroundColor: EMERGENCY_COLORS.background }}>
      <Screen style={{ backgroundColor: EMERGENCY_COLORS.background }} className="pb-8">
        <Pressable
          onPress={() => router.back()}
          className="mb-4 flex-row items-center gap-2 pt-2 active:opacity-70"
        >
          <BackIcon />
          <Text variant="bodySmall" color="muted">
            Back
          </Text>
        </Pressable>

        <View
          className="mb-6 flex-row items-center gap-2 rounded-xl px-4 py-3"
          style={{ backgroundColor: EMERGENCY_COLORS.primaryLight }}
        >
          <View
            className="h-3 w-3 rounded-full"
            style={{ backgroundColor: EMERGENCY_COLORS.primary }}
          />
          <Text
            variant="label"
            style={{ color: EMERGENCY_COLORS.primary, fontWeight: '700' }}
          >
            Ambulance En Route — Stay where you are
          </Text>
        </View>

        <AmbulanceTracker tracking={tracking} />

        <View className="mt-8 gap-3">
          <Button
            title={`Call Driver — ${tracking.driverName}`}
            onPress={handleCallDriver}
            fullWidth
            size="lg"
            variant="danger"
          />
          <Button
            title="Cancel Request"
            onPress={handleCancel}
            fullWidth
            variant="outline"
          />
        </View>
      </Screen>
    </View>
  );
}

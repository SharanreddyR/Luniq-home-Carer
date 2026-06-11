import { Stack } from 'expo-router';

import { EMERGENCY_COLORS } from '@/constants/emergency';

export default function EmergencyLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'fade_from_bottom',
        contentStyle: { backgroundColor: EMERGENCY_COLORS.background },
      }}
    />
  );
}

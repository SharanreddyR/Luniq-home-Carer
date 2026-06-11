import { Stack } from 'expo-router';

import { VITAL_COLORS } from '@/constants/familyMonitoring';

export default function FamilyMonitoringLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        contentStyle: { backgroundColor: VITAL_COLORS.background },
      }}
    />
  );
}

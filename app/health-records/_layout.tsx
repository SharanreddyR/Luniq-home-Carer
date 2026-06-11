import { Stack } from 'expo-router';

import { VAULT_COLORS } from '@/constants/healthRecords';

export default function HealthRecordsLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        contentStyle: { backgroundColor: VAULT_COLORS.background },
      }}
    />
  );
}

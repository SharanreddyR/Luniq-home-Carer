import { Stack } from 'expo-router';

import { IOT_COLORS } from '@/constants/wearables';

export default function WearablesLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        contentStyle: { backgroundColor: IOT_COLORS.background },
      }}
    />
  );
}

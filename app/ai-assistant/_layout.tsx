import { Stack } from 'expo-router';

import { AI_COLORS } from '@/constants/aiAssistant';

export default function AIAssistantLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_bottom',
        contentStyle: { backgroundColor: AI_COLORS.background },
      }}
    />
  );
}

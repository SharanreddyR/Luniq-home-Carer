import { View } from 'react-native';
import LottieView from 'lottie-react-native';

import { Text } from '@/components/ui';

interface LottieLoaderProps {
  message?: string;
  size?: number;
}

export function LottieLoader({
  message = 'Loading your care data...',
  size = 120,
}: LottieLoaderProps) {
  return (
    <View className="items-center justify-center py-8">
      <LottieView
        source={require('@/assets/animations/loading.json')}
        autoPlay
        loop
        style={{ width: size, height: size }}
      />
      {message && (
        <Text variant="bodySmall" color="muted" className="mt-2">
          {message}
        </Text>
      )}
    </View>
  );
}

import { View } from 'react-native';
import LottieView from 'lottie-react-native';

import { Text } from './Text';
import { useTheme } from '@/hooks/useTheme';

type LoadingVariant = 'spinner' | 'lottie' | 'inline';

interface LoadingStateProps {
  message?: string;
  variant?: LoadingVariant;
  fullScreen?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const sizeMap = { sm: 48, md: 80, lg: 120 };

export function LoadingState({
  message = 'Loading your care data...',
  variant = 'lottie',
  fullScreen = false,
  size = 'md',
}: LoadingStateProps) {
  const { colors } = useTheme();
  const dimension = sizeMap[size];

  return (
    <View
      className={`items-center justify-center ${fullScreen ? 'flex-1' : 'py-10'}`}
      accessibilityLabel={message}
      accessibilityRole="progressbar"
    >
      {variant === 'lottie' ? (
        <LottieView
          source={require('@/assets/animations/loading.json')}
          autoPlay
          loop
          style={{ width: dimension, height: dimension }}
        />
      ) : (
        <View
          className="rounded-full border-2"
          style={{
            width: dimension / 2,
            height: dimension / 2,
            borderColor: colors.primaryLight,
            borderTopColor: colors.primary,
          }}
        />
      )}

      {message && (
        <Text variant="bodySmall" color="muted" className="mt-4 text-center px-8">
          {message}
        </Text>
      )}
    </View>
  );
}

/** Section-level loading with skeleton fallback */
interface SectionLoadingProps {
  title?: string;
  skeleton?: React.ReactNode;
}

export function SectionLoading({ title, skeleton }: SectionLoadingProps) {
  return (
    <View className="gap-4">
      {title && (
        <Text variant="h4" color="muted">
          {title}
        </Text>
      )}
      {skeleton ?? <LoadingState variant="inline" size="sm" message="" />}
    </View>
  );
}

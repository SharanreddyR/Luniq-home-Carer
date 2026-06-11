import { useEffect } from 'react';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withDelay,
  withTiming,
  Easing,
} from 'react-native-reanimated';

import { designTokens } from '@/theme/tokens';

interface AnimatedSectionProps {
  children: React.ReactNode;
  index?: number;
  className?: string;
  /** Reduce motion for performance on long pages */
  disabled?: boolean;
}

export function AnimatedSection({
  children,
  index = 0,
  className = '',
  disabled = false,
}: AnimatedSectionProps) {
  const opacity = useSharedValue(disabled ? 1 : 0);
  const translateY = useSharedValue(disabled ? 0 : 16);

  useEffect(() => {
    if (disabled) return;

    const delay = Math.min(index * 60, 360);
    const duration = designTokens.animation.slow;

    opacity.value = withDelay(
      delay,
      withTiming(1, { duration, easing: Easing.out(Easing.cubic) }),
    );
    translateY.value = withDelay(
      delay,
      withTiming(0, { duration, easing: Easing.out(Easing.cubic) }),
    );
  }, [index, opacity, translateY, disabled]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={animatedStyle} className={className}>
      {children}
    </Animated.View>
  );
}

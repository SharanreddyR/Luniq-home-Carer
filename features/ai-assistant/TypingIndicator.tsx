import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  withDelay,
} from 'react-native-reanimated';

import { Text } from '@/components/ui';
import { AI_COLORS } from '@/constants/aiAssistant';

function AnimatedDot({ delay }: { delay: number }) {
  const opacity = useSharedValue(0.3);

  useEffect(() => {
    opacity.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(1, { duration: 400 }),
          withTiming(0.3, { duration: 400 }),
        ),
        -1,
      ),
    );
  }, [delay, opacity]);

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        {
          width: 8,
          height: 8,
          borderRadius: 4,
          backgroundColor: AI_COLORS.textMuted,
          marginHorizontal: 3,
        },
        style,
      ]}
    />
  );
}

export function TypingIndicator() {
  return (
    <View className="mb-3 flex-row items-start">
      <View
        className="rounded-2xl rounded-tl-sm px-4 py-3.5"
        style={{
          backgroundColor: AI_COLORS.assistantBubble,
          borderWidth: 1,
          borderColor: AI_COLORS.assistantBorder,
          maxWidth: '80%',
        }}
      >
        <View className="flex-row items-center">
          <AnimatedDot delay={0} />
          <AnimatedDot delay={150} />
          <AnimatedDot delay={300} />
        </View>
        <Text variant="caption" color="muted" className="mt-1.5">
          Luniq AI is thinking...
        </Text>
      </View>
    </View>
  );
}
